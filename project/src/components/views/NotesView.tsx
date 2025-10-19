import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase, Note } from '../../lib/supabase';
import { Plus, FileText, Trash2, Edit2, Save, X } from 'lucide-react';

export function NotesView() {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('notes')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (data) setNotes(data);
  };

  const handleSave = async () => {
    if (!user) return;

    if (!title.trim()) {
      setError('¡El título es obligatorio! Por favor ingresa un título para tu nota.');
      return;
    }

    if (!content.trim()) {
      setError('El contenido no puede estar vacío.');
      return;
    }

    setError('');

    if (editingNote) {
      const { error } = await supabase
        .from('notes')
        .update({
          title: title.trim(),
          content: content.trim(),
          updated_at: new Date().toISOString()
        })
        .eq('id', editingNote.id);

      if (!error) {
        setEditingNote(null);
        setTitle('');
        setContent('');
        loadNotes();
      }
    } else {
      const { error } = await supabase
        .from('notes')
        .insert({
          user_id: user.id,
          title: title.trim(),
          content: content.trim()
        });

      if (!error) {
        setIsCreating(false);
        setTitle('');
        setContent('');
        loadNotes();
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar esta nota?')) {
      await supabase.from('notes').delete().eq('id', id);
      loadNotes();
    }
  };

  const handleEdit = (note: Note) => {
    setEditingNote(note);
    setTitle(note.title);
    setContent(note.content);
    setIsCreating(false);
    setError('');
  };

  const handleCancel = () => {
    setIsCreating(false);
    setEditingNote(null);
    setTitle('');
    setContent('');
    setError('');
  };

  if (isCreating || editingNote) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">
            {editingNote ? 'Editar Nota' : 'Nueva Nota'}
          </h1>
          <button
            onClick={handleCancel}
            className="p-2 bg-purple-800/50 hover:bg-purple-800 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 text-red-200">
            {error}
          </div>
        )}

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Título *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error && e.target.value.trim()) setError('');
              }}
              className={`w-full bg-purple-800/50 border ${
                error && !title.trim() ? 'border-red-500' : 'border-purple-700'
              } rounded-lg px-4 py-3 text-white placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50`}
              placeholder="Título de la nota (obligatorio)"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Contenido
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full h-96 bg-purple-800/50 border border-purple-700 rounded-lg p-4 text-white placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 resize-none"
              placeholder="Escribe tus notas aquí..."
            />
          </div>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-colors"
          >
            <Save className="w-5 h-5" />
            Guardar Nota
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Mis Notas</h1>
          <p className="text-purple-300">Organiza tus apuntes y ideas</p>
        </div>
        <button
          onClick={() => setIsCreating(true)}
          className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-colors"
        >
          <Plus className="w-5 h-5" />
          Nueva Nota
        </button>
      </div>

      {notes.length === 0 ? (
        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-12 border border-purple-700/50 text-center">
          <FileText className="w-16 h-16 mx-auto mb-4 text-purple-400" />
          <h3 className="text-xl font-semibold mb-2">No tienes notas aún</h3>
          <p className="text-purple-300 mb-6">Comienza creando tu primera nota</p>
          <button
            onClick={() => setIsCreating(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-colors"
          >
            <Plus className="w-5 h-5" />
            Crear Primera Nota
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <div
              key={note.id}
              className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50 hover:border-purple-500 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <FileText className="w-6 h-6 text-purple-400 flex-shrink-0" />
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(note)}
                    className="p-2 bg-purple-700/50 hover:bg-purple-700 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(note.id)}
                    className="p-2 bg-red-700/50 hover:bg-red-700 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2">{note.title}</h3>
              <p className="text-purple-300 text-sm line-clamp-4 mb-4">{note.content}</p>
              <p className="text-xs text-purple-400">
                {new Date(note.updated_at).toLocaleDateString('es-ES')}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
