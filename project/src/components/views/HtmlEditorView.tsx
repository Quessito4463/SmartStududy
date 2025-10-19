import React, { useState } from 'react';
import { Code, Play, Eye } from 'lucide-react';

export function HtmlEditorView() {
  const [html, setHtml] = useState('<!DOCTYPE html>\n<html>\n<head>\n  <title>Mi Página</title>\n</head>\n<body>\n  <h1>¡Hola Mundo!</h1>\n</body>\n</html>');
  const [css, setCss] = useState('body {\n  font-family: Arial, sans-serif;\n  padding: 20px;\n  background: #f0f0f0;\n}\n\nh1 {\n  color: #8b5cf6;\n}');
  const [js, setJs] = useState('// Escribe tu código JavaScript aquí\nconsole.log("¡Hola desde JavaScript!");');
  const [output, setOutput] = useState('');
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html');

  const runCode = () => {
    const combinedCode = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>${css}</style>
        </head>
        <body>
          ${html}
          <script>${js}<\/script>
        </body>
      </html>
    `;
    setOutput(combinedCode);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Editor HTML/CSS/JS</h1>
          <p className="text-purple-300">Crea y prueba tu código en tiempo real</p>
        </div>
        <button
          onClick={runCode}
          className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition-colors"
        >
          <Play className="w-5 h-5" />
          Ejecutar Código
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl border border-purple-700/50 overflow-hidden">
            <div className="flex border-b border-purple-700/50">
              <button
                onClick={() => setActiveTab('html')}
                className={`flex-1 px-4 py-3 font-semibold transition-colors flex items-center justify-center gap-2 ${
                  activeTab === 'html'
                    ? 'bg-purple-600 text-white'
                    : 'bg-purple-800/30 text-purple-300 hover:bg-purple-800/50'
                }`}
              >
                <Code className="w-4 h-4" />
                HTML
              </button>
              <button
                onClick={() => setActiveTab('css')}
                className={`flex-1 px-4 py-3 font-semibold transition-colors flex items-center justify-center gap-2 ${
                  activeTab === 'css'
                    ? 'bg-purple-600 text-white'
                    : 'bg-purple-800/30 text-purple-300 hover:bg-purple-800/50'
                }`}
              >
                <Code className="w-4 h-4" />
                CSS
              </button>
              <button
                onClick={() => setActiveTab('js')}
                className={`flex-1 px-4 py-3 font-semibold transition-colors flex items-center justify-center gap-2 ${
                  activeTab === 'js'
                    ? 'bg-purple-600 text-white'
                    : 'bg-purple-800/30 text-purple-300 hover:bg-purple-800/50'
                }`}
              >
                <Code className="w-4 h-4" />
                JavaScript
              </button>
            </div>

            <div className="p-4">
              {activeTab === 'html' && (
                <textarea
                  value={html}
                  onChange={(e) => setHtml(e.target.value)}
                  className="w-full h-96 bg-purple-950/50 border border-purple-700 rounded-lg p-4 text-white font-mono text-sm placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 resize-none"
                  placeholder="Escribe tu HTML aquí..."
                  spellCheck={false}
                />
              )}
              {activeTab === 'css' && (
                <textarea
                  value={css}
                  onChange={(e) => setCss(e.target.value)}
                  className="w-full h-96 bg-purple-950/50 border border-purple-700 rounded-lg p-4 text-white font-mono text-sm placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 resize-none"
                  placeholder="Escribe tu CSS aquí..."
                  spellCheck={false}
                />
              )}
              {activeTab === 'js' && (
                <textarea
                  value={js}
                  onChange={(e) => setJs(e.target.value)}
                  className="w-full h-96 bg-purple-950/50 border border-purple-700 rounded-lg p-4 text-white font-mono text-sm placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 resize-none"
                  placeholder="Escribe tu JavaScript aquí..."
                  spellCheck={false}
                />
              )}
            </div>
          </div>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl border border-purple-700/50 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-purple-700/50 bg-purple-800/30">
            <Eye className="w-4 h-4 text-purple-400" />
            <span className="font-semibold">Vista Previa</span>
          </div>
          <div className="bg-white">
            {output ? (
              <iframe
                srcDoc={output}
                title="output"
                sandbox="allow-scripts"
                className="w-full h-[450px] border-0"
              />
            ) : (
              <div className="h-[450px] flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <Play className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p>Haz clic en "Ejecutar Código" para ver el resultado</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
        <h3 className="text-lg font-bold mb-4">Consejos</h3>
        <ul className="space-y-2 text-purple-300">
          <li>• Escribe tu código HTML, CSS y JavaScript en las pestañas correspondientes</li>
          <li>• Haz clic en "Ejecutar Código" para ver el resultado en la vista previa</li>
          <li>• Los cambios se aplican inmediatamente al ejecutar</li>
          <li>• Puedes crear páginas web completas con formularios, estilos y funcionalidad</li>
        </ul>
      </div>
    </div>
  );
}
