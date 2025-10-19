import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

interface VocabularyGameProps {
  onComplete: (score: number) => void;
  onClose: () => void;
}

const words = [
  { english: 'apple', spanish: 'manzana', hint: 'Una fruta roja' },
  { english: 'book', spanish: 'libro', hint: 'Para leer' },
  { english: 'water', spanish: 'agua', hint: 'Para beber' },
  { english: 'house', spanish: 'casa', hint: 'Donde vives' },
  { english: 'dog', spanish: 'perro', hint: 'Animal doméstico' },
  { english: 'cat', spanish: 'gato', hint: 'Animal que maulla' },
  { english: 'sun', spanish: 'sol', hint: 'Brilla en el día' },
  { english: 'moon', spanish: 'luna', hint: 'Brilla en la noche' },
  { english: 'tree', spanish: 'árbol', hint: 'Planta grande' },
  { english: 'car', spanish: 'carro', hint: 'Vehículo con ruedas' }
];

export function VocabularyGame({ onComplete }: VocabularyGameProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    generateOptions();
  }, [currentWordIndex]);

  const generateOptions = () => {
    const currentWord = words[currentWordIndex];
    const wrongOptions = words
      .filter(w => w.english !== currentWord.english)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(w => w.spanish);

    const allOptions = [...wrongOptions, currentWord.spanish].sort(() => Math.random() - 0.5);
    setOptions(allOptions);
  };

  const handleAnswer = (selected: string) => {
    const currentWord = words[currentWordIndex];
    const isCorrect = selected === currentWord.spanish;

    setFeedback(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentWordIndex + 1 < words.length) {
        setCurrentWordIndex(currentWordIndex + 1);
        setFeedback(null);
        setShowHint(false);
      } else {
        onComplete((score + (isCorrect ? 1 : 0)) * 10);
      }
    }, 1500);
  };

  const currentWord = words[currentWordIndex];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50">
        <div className="flex items-center justify-between mb-8">
          <div className="text-2xl font-bold">Puntos: {score * 10}</div>
          <div className="text-lg text-purple-300">
            Palabra {currentWordIndex + 1}/{words.length}
          </div>
        </div>

        <div className="text-center mb-8">
          <div className="text-6xl font-bold mb-4">{currentWord.english}</div>
          <button
            onClick={() => setShowHint(!showHint)}
            className="text-purple-400 hover:text-purple-300 text-sm"
          >
            {showHint ? currentWord.hint : 'Ver pista'}
          </button>
        </div>

        {feedback && (
          <div className={`text-center mb-6 text-xl ${
            feedback === 'correct' ? 'text-green-400' : 'text-red-400'
          }`}>
            {feedback === 'correct' ? (
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-6 h-6" />
                <span>¡Correcto!</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <XCircle className="w-6 h-6" />
                <span>Incorrecto. La respuesta era: {currentWord.spanish}</span>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              disabled={feedback !== null}
              className={`p-6 rounded-lg text-xl font-semibold transition-all ${
                feedback === null
                  ? 'bg-purple-800/50 hover:bg-purple-700 border border-purple-600'
                  : option === currentWord.spanish
                  ? 'bg-green-600/50 border border-green-500'
                  : 'bg-purple-800/30 border border-purple-700/50 opacity-50'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
