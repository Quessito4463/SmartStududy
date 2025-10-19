import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase, Game } from '../../lib/supabase';
import { Gamepad2, Trophy, Play, X } from 'lucide-react';
import { MathQuizGame } from '../games/MathQuizGame';
import { VocabularyGame } from '../games/VocabularyGame';
import { MemoryGame } from '../games/MemoryGame';
import { SpellingGame } from '../games/SpellingGame';

export function GamesView() {
  const { user } = useAuth();
  const [games, setGames] = useState<Game[]>([]);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [scores, setScores] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    loadGames();
  }, []);

  const loadGames = async () => {
    const { data } = await supabase
      .from('games')
      .select('*')
      .order('created_at');

    if (data) {
      setGames(data);

      if (user) {
        const { data: scoresData } = await supabase
          .from('game_scores')
          .select('game_id, score')
          .eq('user_id', user.id)
          .order('completed_at', { ascending: false });

        if (scoresData) {
          const scoresMap = new Map();
          scoresData.forEach(s => {
            if (!scoresMap.has(s.game_id)) {
              scoresMap.set(s.game_id, s.score);
            }
          });
          setScores(scoresMap);
        }
      }
    }
  };

  const saveScore = async (gameId: string, score: number) => {
    if (!user) return;

    await supabase
      .from('game_scores')
      .insert({
        user_id: user.id,
        game_id: gameId,
        score: score,
        completed_at: new Date().toISOString()
      });

    loadGames();
  };

  const renderGame = () => {
    if (!selectedGame) return null;

    const gameProps = {
      onComplete: (score: number) => {
        saveScore(selectedGame.id, score);
        setSelectedGame(null);
      },
      onClose: () => setSelectedGame(null)
    };

    if (selectedGame.title.includes('Matemáticas') || selectedGame.title.includes('Operaciones')) {
      return <MathQuizGame {...gameProps} />;
    }
    if (selectedGame.title.includes('Vocabulario') || selectedGame.title.includes('Inglés')) {
      return <VocabularyGame {...gameProps} />;
    }
    if (selectedGame.title.includes('Memory') || selectedGame.title.includes('Ciencias')) {
      return <MemoryGame {...gameProps} />;
    }
    if (selectedGame.title.includes('Spelling')) {
      return <SpellingGame {...gameProps} />;
    }

    return <MathQuizGame {...gameProps} />;
  };

  if (selectedGame) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{selectedGame.title}</h1>
            <p className="text-purple-300">{selectedGame.description}</p>
          </div>
          <button
            onClick={() => setSelectedGame(null)}
            className="p-3 bg-purple-800/50 hover:bg-purple-800 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        {renderGame()}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Juegos Educativos</h1>
        <p className="text-purple-300">Aprende mientras te diviertes</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => (
          <div
            key={game.id}
            className="bg-purple-900/50 backdrop-blur-xl rounded-xl border border-purple-700/50 overflow-hidden hover:border-purple-500 transition-all group"
          >
            <div className="h-48 bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center">
              <Gamepad2 className="w-16 h-16 text-white/80" />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-purple-700/50 rounded-full text-xs font-semibold">
                  {game.category}
                </span>
                <span className="px-3 py-1 bg-purple-700/50 rounded-full text-xs font-semibold">
                  {game.difficulty}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-purple-300 transition-colors">
                {game.title}
              </h3>
              <p className="text-purple-300 text-sm mb-4">{game.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-purple-400">
                  {scores.has(game.id) && (
                    <>
                      <Trophy className="w-4 h-4 text-yellow-400" />
                      <span>Mejor: {scores.get(game.id)}</span>
                    </>
                  )}
                </div>
                <button
                  onClick={() => setSelectedGame(game)}
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm font-semibold transition-colors"
                >
                  <Play className="w-4 h-4" />
                  Jugar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
