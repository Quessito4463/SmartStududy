import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, Volume2 } from 'lucide-react';

interface SpellingGameProps {
  onComplete: (score: number) => void;
  onClose: () => void;
}

const spellingWords = [
  { word: 'beautiful', hint: 'hermoso/a' },
  { word: 'necessary', hint: 'necesario' },
  { word: 'yesterday', hint: 'ayer' },
  { word: 'tomorrow', hint: 'mañana' },
  { word: 'restaurant', hint: 'restaurante' },
  { word: 'chocolate', hint: 'chocolate' },
  { word: 'computer', hint: 'computadora' },
  { word: 'education', hint: 'educación' },
  { word: 'telephone', hint: 'teléfono' },
  { word: 'exercise', hint: 'ejercicio' }
];

export function SpellingGame({ onComplete }: SpellingGameProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentWord = spellingWords[currentWordIndex];

  const speakWord = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(currentWord.word);
      utterance.lang = 'en-US';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    speakWord();
  }, [currentWordIndex]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isCorrect = userInput.toLowerCase().trim() === currentWord.word.toLowerCase();
    setFeedback(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentWordIndex + 1 < spellingWords.length) {
        setCurrentWordIndex(currentWordIndex + 1);
        setUserInput('');
        setFeedback(null);
      } else {
        onComplete((score + (isCorrect ? 1 : 0)) * 10);
      }
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50">
        <div className="flex items-center justify-between mb-8">
          <div className="text-2xl font-bold">Puntos: {score * 10}</div>
          <div className="text-lg text-purple-300">
            Palabra {currentWordIndex + 1}/{spellingWords.length}
          </div>
        </div>

        <div className="text-center mb-8">
          <button
            onClick={speakWord}
            className="mb-6 p-8 bg-purple-600 hover:bg-purple-700 rounded-full transition-colors"
          >
            <Volume2 className="w-12 h-12" />
          </button>
          <p className="text-purple-300 mb-2">Escucha y escribe la palabra</p>
          <p className="text-sm text-purple-400">Pista: {currentWord.hint}</p>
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
                <span>Incorrecto. La palabra era: {currentWord.word}</span>
              </div>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            disabled={feedback !== null}
            className="w-full bg-purple-800/50 border border-purple-700 rounded-lg px-6 py-4 text-center text-2xl text-white placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
            placeholder="Escribe aquí..."
            autoFocus
          />

          {!feedback && (
            <button
              type="submit"
              disabled={!userInput.trim()}
              className="w-full px-8 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
            >
              Verificar
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
