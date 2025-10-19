import React, { useState, useEffect } from 'react';
import { Search, ExternalLink } from 'lucide-react';

export function SearchView() {
  const [searchLoaded, setSearchLoaded] = useState(false);

  useEffect(() => {
    if (!searchLoaded) {
      const script = document.createElement('script');
      script.src = 'https://cse.google.com/cse.js?cx=f490cce19a61e4c47';
      script.async = true;
      document.body.appendChild(script);
      setSearchLoaded(true);

      return () => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      };
    }
  }, [searchLoaded]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Buscador Web</h1>
        <p className="text-purple-300">Busca información en la web sin salir de SmartEstudy</p>
      </div>

      <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50">
        <div className="flex items-center gap-3 mb-6">
          <Search className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-bold">Búsqueda Integrada de Google</h2>
        </div>

        <div className="bg-white rounded-lg p-6">
          <div className="gcse-search"></div>
        </div>

        <div className="mt-6 p-4 bg-purple-800/30 rounded-lg">
          <h3 className="font-semibold mb-2 flex items-center gap-2">
            <ExternalLink className="w-5 h-5" />
            Información
          </h3>
          <ul className="space-y-2 text-sm text-purple-300">
            <li>• Los resultados se muestran directamente en esta página</li>
            <li>• Puedes buscar cualquier tema relacionado con tu aprendizaje</li>
            <li>• Los enlaces se abren en ventanas nuevas para que no pierdas tu progreso</li>
            <li>• Búsqueda proporcionada por Google Custom Search</li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <h3 className="font-bold mb-2">Búsquedas Sugeridas</h3>
          <ul className="space-y-2 text-sm text-purple-300">
            <li>• Tutoriales de programación</li>
            <li>• Ejercicios de matemáticas</li>
            <li>• Gramática inglesa</li>
            <li>• Historia mundial</li>
          </ul>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <h3 className="font-bold mb-2">Recursos Educativos</h3>
          <ul className="space-y-2 text-sm text-purple-300">
            <li>• Khan Academy</li>
            <li>• Wikipedia</li>
            <li>• YouTube Educativo</li>
            <li>• Coursera</li>
          </ul>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <h3 className="font-bold mb-2">Consejos de Búsqueda</h3>
          <ul className="space-y-2 text-sm text-purple-300">
            <li>• Usa palabras clave específicas</li>
            <li>• Agrega "tutorial" para guías</li>
            <li>• Usa comillas para frases exactas</li>
            <li>• Filtra por tipo de contenido</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
