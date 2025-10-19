import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase, Project } from '../../lib/supabase';
import { Plus, FolderKanban, Trash2, Edit2, Save, X, Calendar } from 'lucide-react';

export function ProjectsView() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('active');

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('projects')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (data) setProjects(data);
  };

  const handleSave = async () => {
    if (!user || !title.trim()) return;

    if (editingProject) {
      const { error } = await supabase
        .from('projects')
        .update({
          title: title.trim(),
          description: description.trim(),
          due_date: dueDate || null,
          status,
          updated_at: new Date().toISOString()
        })
        .eq('id', editingProject.id);

      if (!error) {
        setEditingProject(null);
        resetForm();
        loadProjects();
      }
    } else {
      const { error } = await supabase
        .from('projects')
        .insert({
          user_id: user.id,
          title: title.trim(),
          description: description.trim(),
          due_date: dueDate || null,
          status
        });

      if (!error) {
        setIsCreating(false);
        resetForm();
        loadProjects();
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar este proyecto?')) {
      await supabase.from('projects').delete().eq('id', id);
      loadProjects();
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setTitle(project.title);
    setDescription(project.description);
    setDueDate(project.due_date ? project.due_date.split('T')[0] : '');
    setStatus(project.status);
    setIsCreating(false);
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setDueDate('');
    setStatus('active');
  };

  const handleCancel = () => {
    setIsCreating(false);
    setEditingProject(null);
    resetForm();
  };

  if (isCreating || editingProject) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">
            {editingProject ? 'Editar Proyecto' : 'Nuevo Proyecto'}
          </h1>
          <button
            onClick={handleCancel}
            className="p-2 bg-purple-800/50 hover:bg-purple-800 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Título
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-purple-800/50 border border-purple-700 rounded-lg px-4 py-3 text-white placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
              placeholder="Nombre del proyecto"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Descripción
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-32 bg-purple-800/50 border border-purple-700 rounded-lg p-4 text-white placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 resize-none"
              placeholder="Describe tu proyecto..."
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-purple-300 mb-2">
                Fecha de Entrega
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-purple-800/50 border border-purple-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-purple-300 mb-2">
                Estado
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-purple-800/50 border border-purple-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
              >
                <option value="active">Activo</option>
                <option value="completed">Completado</option>
                <option value="on-hold">En Pausa</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={!title.trim()}
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
          >
            <Save className="w-5 h-5" />
            Guardar Proyecto
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Mis Proyectos</h1>
          <p className="text-purple-300">Organiza tus trabajos y tareas</p>
        </div>
        <button
          onClick={() => setIsCreating(true)}
          className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-colors"
        >
          <Plus className="w-5 h-5" />
          Nuevo Proyecto
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-12 border border-purple-700/50 text-center">
          <FolderKanban className="w-16 h-16 mx-auto mb-4 text-purple-400" />
          <h3 className="text-xl font-semibold mb-2">No tienes proyectos aún</h3>
          <p className="text-purple-300 mb-6">Comienza creando tu primer proyecto</p>
          <button
            onClick={() => setIsCreating(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-colors"
          >
            <Plus className="w-5 h-5" />
            Crear Primer Proyecto
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50 hover:border-purple-500 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <FolderKanban className="w-6 h-6 text-purple-400" />
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(project)}
                    className="p-2 bg-purple-700/50 hover:bg-purple-700 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="p-2 bg-red-700/50 hover:bg-red-700 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2">{project.title}</h3>
              <p className="text-purple-300 text-sm mb-4 line-clamp-2">{project.description}</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className={`px-3 py-1 rounded-full ${
                    project.status === 'completed'
                      ? 'bg-green-700/50 text-green-300'
                      : project.status === 'on-hold'
                      ? 'bg-yellow-700/50 text-yellow-300'
                      : 'bg-purple-700/50 text-purple-300'
                  }`}>
                    {project.status === 'completed' ? 'Completado' : project.status === 'on-hold' ? 'En Pausa' : 'Activo'}
                  </span>
                </div>
                {project.due_date && (
                  <div className="flex items-center gap-2 text-sm text-purple-400">
                    <Calendar className="w-4 h-4" />
                    {new Date(project.due_date).toLocaleDateString('es-ES')}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
