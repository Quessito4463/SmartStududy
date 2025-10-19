import React, { useState } from 'react';
import { Calculator, Languages, FileText, Calendar } from 'lucide-react';
import { ScientificCalculator } from '../tools/ScientificCalculator';
import { Translator } from '../tools/Translator';

type ToolType = 'calculator' | 'translator' | null;

export function ToolsView() {
  const [selectedTool, setSelectedTool] = useState<ToolType>(null);

  const tools = [
    {
      id: 'calculator' as ToolType,
      name: 'Calculadora Científica',
      description: 'Realiza cálculos matemáticos avanzados',
      icon: Calculator,
      color: 'from-blue-600 to-blue-800'
    },
    {
      id: 'translator' as ToolType,
      name: 'Traductor',
      description: 'Traduce entre español e inglés',
      icon: Languages,
      color: 'from-green-600 to-green-800'
    },
    {
      id: null,
      name: 'Generador de Resúmenes',
      description: 'Crea resúmenes automáticos de textos',
      icon: FileText,
      color: 'from-purple-600 to-purple-800'
    },
    {
      id: null,
      name: 'Calendario de Estudio',
      description: 'Organiza tu tiempo y recordatorios',
      icon: Calendar,
      color: 'from-orange-600 to-orange-800'
    }
  ];

  if (selectedTool === 'calculator') {
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedTool(null)}
          className="px-4 py-2 bg-purple-800/50 hover:bg-purple-800 rounded-lg transition-colors"
        >
          ← Volver
        </button>
        <ScientificCalculator />
      </div>
    );
  }

  if (selectedTool === 'translator') {
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedTool(null)}
          className="px-4 py-2 bg-purple-800/50 hover:bg-purple-800 rounded-lg transition-colors"
        >
          ← Volver
        </button>
        <Translator />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Herramientas Útiles</h1>
        <p className="text-purple-300">Recursos para facilitar tu estudio</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map((tool) => (
          <button
            key={tool.name}
            onClick={() => tool.id && setSelectedTool(tool.id)}
            disabled={!tool.id}
            className={`bg-purple-900/50 backdrop-blur-xl rounded-xl border border-purple-700/50 overflow-hidden hover:border-purple-500 transition-all group text-left ${
              !tool.id ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <div className={`h-32 bg-gradient-to-br ${tool.color} flex items-center justify-center`}>
              <tool.icon className="w-12 h-12 text-white/80" />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold mb-2 group-hover:text-purple-300 transition-colors">
                {tool.name}
              </h3>
              <p className="text-purple-300 text-sm">{tool.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
