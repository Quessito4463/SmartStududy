import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase, LibraryItem } from '../../lib/supabase';
import { Plus, FileText, Trash2, Download, Upload } from 'lucide-react';

export function LibraryView() {
  const { user } = useAuth();
  const [items, setItems] = useState<LibraryItem[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [title, setTitle] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const [fileType, setFileType] = useState('pdf');

  useEffect(() => {
    loadLibrary();
  }, []);

  const loadLibrary = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('library_items')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (data) setItems(data);
  };

  const handleSave = async () => {
    if (!user || !title.trim() || !fileUrl.trim()) return;

    const { error } = await supabase
      .from('library_items')
      .insert({
        user_id: user.id,
        title: title.trim(),
        type: fileType,
        file_url: fileUrl.trim(),
        file_size: 0
      });

    if (!error) {
      setIsUploading(false);
      setTitle('');
      setFileUrl('');
      loadLibrary();
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar este elemento?')) {
      await supabase.from('library_items').delete().eq('id', id);
      loadLibrary();
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Mi Biblioteca</h1>
          <p className="text-purple-300">Guarda y organiza tus materiales de estudio</p>
        </div>
        <button
          onClick={() => setIsUploading(!isUploading)}
          className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-colors"
        >
          <Plus className="w-5 h-5" />
          Agregar Material
        </button>
      </div>

      {isUploading && (
        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50 space-y-6">
          <h3 className="text-xl font-bold">Nuevo Material</h3>

          <div>
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Título
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-purple-800/50 border border-purple-700 rounded-lg px-4 py-3 text-white placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
              placeholder="Nombre del material"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Tipo de Archivo
            </label>
            <select
              value={fileType}
              onChange={(e) => setFileType(e.target.value)}
              className="w-full bg-purple-800/50 border border-purple-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
            >
              <option value="pdf">PDF</option>
              <option value="doc">Documento</option>
              <option value="image">Imagen</option>
              <option value="video">Video</option>
              <option value="audio">Audio</option>
              <option value="other">Otro</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              URL del Archivo
            </label>
            <input
              type="url"
              value={fileUrl}
              onChange={(e) => setFileUrl(e.target.value)}
              className="w-full bg-purple-800/50 border border-purple-700 rounded-lg px-4 py-3 text-white placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
              placeholder="https://ejemplo.com/archivo.pdf"
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleSave}
              disabled={!title.trim() || !fileUrl.trim()}
              className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
            >
              <Upload className="w-5 h-5" />
              Guardar
            </button>
            <button
              onClick={() => {
                setIsUploading(false);
                setTitle('');
                setFileUrl('');
              }}
              className="px-6 py-3 bg-purple-800/50 hover:bg-purple-800 rounded-lg font-semibold transition-colors"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {items.length === 0 ? (
        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-12 border border-purple-700/50 text-center">
          <FileText className="w-16 h-16 mx-auto mb-4 text-purple-400" />
          <h3 className="text-xl font-semibold mb-2">Tu biblioteca está vacía</h3>
          <p className="text-purple-300 mb-6">Comienza agregando tus materiales de estudio</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50 hover:border-purple-500 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <FileText className="w-8 h-8 text-purple-400" />
                <div className="flex gap-2">
                  <a
                    href={item.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-purple-700/50 hover:bg-purple-700 rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 bg-red-700/50 hover:bg-red-700 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <div className="flex items-center justify-between text-sm">
                <span className="px-3 py-1 bg-purple-700/50 rounded-full">
                  {item.type.toUpperCase()}
                </span>
                <span className="text-purple-400">
                  {new Date(item.created_at).toLocaleDateString('es-ES')}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
