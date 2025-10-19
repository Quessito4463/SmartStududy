import React, { useState } from 'react';
import { Delete } from 'lucide-react';

export function ScientificCalculator() {
  const [display, setDisplay] = useState('0');
  const [memory, setMemory] = useState<number | null>(null);

  const handleNumber = (num: string) => {
    setDisplay(display === '0' ? num : display + num);
  };

  const handleOperator = (op: string) => {
    setDisplay(display + op);
  };

  const handleClear = () => {
    setDisplay('0');
  };

  const handleDelete = () => {
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
  };

  const handleEquals = () => {
    try {
      let result = display
        .replace(/sin\(/g, 'Math.sin(')
        .replace(/cos\(/g, 'Math.cos(')
        .replace(/tan\(/g, 'Math.tan(')
        .replace(/sqrt\(/g, 'Math.sqrt(')
        .replace(/log\(/g, 'Math.log10(')
        .replace(/ln\(/g, 'Math.log(')
        .replace(/π/g, 'Math.PI')
        .replace(/e/g, 'Math.E')
        .replace(/\^/g, '**');

      const calculatedResult = Function('"use strict"; return (' + result + ')')();
      setDisplay(calculatedResult.toString());
    } catch (error) {
      setDisplay('Error');
    }
  };

  const buttons = [
    ['sin', 'cos', 'tan', 'π'],
    ['(', ')', 'sqrt', '^'],
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+']
  ];

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
        <h2 className="text-2xl font-bold mb-6">Calculadora Científica</h2>

        <div className="bg-purple-950/80 rounded-lg p-6 mb-4 border border-purple-700/50">
          <div className="text-right text-3xl font-mono text-white break-all">
            {display}
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          <button
            onClick={handleClear}
            className="flex-1 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition-colors"
          >
            AC
          </button>
          <button
            onClick={handleDelete}
            className="flex-1 py-3 bg-orange-600 hover:bg-orange-700 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <Delete className="w-5 h-5" />
            DEL
          </button>
        </div>

        <div className="grid gap-2">
          {buttons.map((row, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-4 gap-2">
              {row.map((btn) => (
                <button
                  key={btn}
                  onClick={() => {
                    if (btn === '=') {
                      handleEquals();
                    } else if (['+', '-', '*', '/', '^'].includes(btn)) {
                      handleOperator(btn);
                    } else if (['sin', 'cos', 'tan', 'sqrt'].includes(btn)) {
                      handleOperator(btn + '(');
                    } else if (btn === 'π') {
                      handleOperator('π');
                    } else {
                      handleNumber(btn);
                    }
                  }}
                  className={`py-4 rounded-lg font-semibold transition-colors ${
                    btn === '='
                      ? 'bg-green-600 hover:bg-green-700'
                      : ['+', '-', '*', '/', '^'].includes(btn)
                      ? 'bg-purple-700 hover:bg-purple-800'
                      : ['sin', 'cos', 'tan', 'sqrt', 'π'].includes(btn)
                      ? 'bg-purple-600 hover:bg-purple-700 text-sm'
                      : 'bg-purple-800/50 hover:bg-purple-800'
                  }`}
                >
                  {btn}
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-4 text-sm text-purple-300">
          <p>Funciones disponibles:</p>
          <p>• sin, cos, tan (en radianes)</p>
          <p>• sqrt (raíz cuadrada)</p>
          <p>• ^ (potencia)</p>
          <p>• π (pi)</p>
        </div>
      </div>
    </div>
  );
}
