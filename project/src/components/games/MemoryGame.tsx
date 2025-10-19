import React, { useState, useEffect } from 'react';
import { Trophy } from 'lucide-react';

interface MemoryGameProps {
  onComplete: (score: number) => void;
  onClose: () => void;
}

const cards = [
  { id: 1, text: 'H₂O', match: 'Agua' },
  { id: 2, text: 'Agua', match: 'H₂O' },
  { id: 3, text: 'CO₂', match: 'Dióxido de Carbono' },
  { id: 4, text: 'Dióxido de Carbono', match: 'CO₂' },
  { id: 5, text: 'O₂', match: 'Oxígeno' },
  { id: 6, text: 'Oxígeno', match: 'O₂' },
  { id: 7, text: 'NaCl', match: 'Sal' },
  { id: 8, text: 'Sal', match: 'NaCl' },
  { id: 9, text: 'Fe', match: 'Hierro' },
  { id: 10, text: 'Hierro', match: 'Fe' },
  { id: 11, text: 'Au', match: 'Oro' },
  { id: 12, text: 'Oro', match: 'Au' }
];

export function MemoryGame({ onComplete }: MemoryGameProps) {
  const [gameCards, setGameCards] = useState(cards.sort(() => Math.random() - 0.5));
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (flipped.length === 2) {
      const [first, second] = flipped;
      const firstCard = gameCards[first];
      const secondCard = gameCards[second];

      if (firstCard.match === secondCard.text) {
        setMatched([...matched, first, second]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
      setMoves(moves + 1);
    }
  }, [flipped]);

  useEffect(() => {
    if (matched.length === gameCards.length && matched.length > 0) {
      const score = Math.max(100 - moves * 2, 20);
      setTimeout(() => onComplete(score), 500);
    }
  }, [matched]);

  const handleCardClick = (index: number) => {
    if (flipped.length < 2 && !flipped.includes(index) && !matched.includes(index)) {
      setFlipped([...flipped, index]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50">
        <div className="flex items-center justify-between mb-8">
          <div className="text-2xl font-bold">Movimientos: {moves}</div>
          <div className="text-lg text-purple-300">
            Parejas: {matched.length / 2}/{gameCards.length / 2}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {gameCards.map((card, index) => (
            <button
              key={index}
              onClick={() => handleCardClick(index)}
              disabled={matched.includes(index)}
              className={`aspect-square p-4 rounded-lg text-lg font-semibold transition-all ${
                flipped.includes(index) || matched.includes(index)
                  ? matched.includes(index)
                    ? 'bg-green-600 text-white'
                    : 'bg-purple-600 text-white'
                  : 'bg-purple-800 hover:bg-purple-700 text-transparent'
              }`}
            >
              {(flipped.includes(index) || matched.includes(index)) && (
                <div className="flex items-center justify-center h-full">
                  {card.text}
                </div>
              )}
              {!flipped.includes(index) && !matched.includes(index) && (
                <div className="flex items-center justify-center h-full">
                  <Trophy className="w-8 h-8 text-purple-600" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
