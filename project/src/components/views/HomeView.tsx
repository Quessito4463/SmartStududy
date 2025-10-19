import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase, Course, Game } from '../../lib/supabase';
import { BookOpen, Gamepad2, Clock, Trophy, TrendingUp, Zap } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: string) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const { profile } = useAuth();
  const [stats, setStats] = useState({
    coursesCompleted: 0,
    gamesPlayed: 0,
    totalTime: 0,
    streak: 0
  });
  const [recentCourses, setRecentCourses] = useState<Course[]>([]);
  const [popularGames, setPopularGames] = useState<Game[]>([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    const { data: courses } = await supabase
      .from('courses')
      .select('*')
      .limit(3);

    const { data: games } = await supabase
      .from('games')
      .select('*')
      .limit(3);

    if (courses) setRecentCourses(courses);
    if (games) setPopularGames(games);

    if (profile) {
      setStats({
        coursesCompleted: 0,
        gamesPlayed: 0,
        totalTime: profile.total_study_time,
        streak: 0
      });
    }
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl p-8 shadow-2xl">
        <h1 className="text-4xl font-bold mb-2">
          ¡Bienvenido, {profile?.full_name || 'Estudiante'}!
        </h1>
        <p className="text-purple-200 text-lg">
          Listo para seguir aprendiendo hoy
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-600 p-3 rounded-lg">
              <BookOpen className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          <p className="text-purple-300 text-sm mb-1">Cursos Completados</p>
          <p className="text-3xl font-bold">{stats.coursesCompleted}</p>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-600 p-3 rounded-lg">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <Trophy className="w-5 h-5 text-yellow-400" />
          </div>
          <p className="text-purple-300 text-sm mb-1">Juegos Jugados</p>
          <p className="text-3xl font-bold">{stats.gamesPlayed}</p>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-600 p-3 rounded-lg">
              <Clock className="w-6 h-6" />
            </div>
            <Zap className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-purple-300 text-sm mb-1">Tiempo de Estudio</p>
          <p className="text-3xl font-bold">{formatTime(stats.totalTime)}</p>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-600 p-3 rounded-lg">
              <Trophy className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5 text-purple-400" />
          </div>
          <p className="text-purple-300 text-sm mb-1">Racha de Días</p>
          <p className="text-3xl font-bold">{stats.streak}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Cursos Destacados</h2>
            <button
              onClick={() => onNavigate('courses')}
              className="text-purple-400 hover:text-purple-300 text-sm font-medium"
            >
              Ver todos
            </button>
          </div>
          <div className="space-y-4">
            {recentCourses.map((course) => (
              <div
                key={course.id}
                className="bg-purple-800/30 rounded-lg p-4 hover:bg-purple-800/50 transition-colors cursor-pointer"
                onClick={() => onNavigate('courses')}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{course.title}</h3>
                    <p className="text-sm text-purple-300 mb-2">{course.description}</p>
                    <div className="flex items-center gap-4 text-xs text-purple-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {course.duration_minutes} min
                      </span>
                      <span className="px-2 py-1 bg-purple-700/50 rounded">
                        {course.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Juegos Populares</h2>
            <button
              onClick={() => onNavigate('games')}
              className="text-purple-400 hover:text-purple-300 text-sm font-medium"
            >
              Ver todos
            </button>
          </div>
          <div className="space-y-4">
            {popularGames.map((game) => (
              <div
                key={game.id}
                className="bg-purple-800/30 rounded-lg p-4 hover:bg-purple-800/50 transition-colors cursor-pointer"
                onClick={() => onNavigate('games')}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{game.title}</h3>
                    <p className="text-sm text-purple-300 mb-2">{game.description}</p>
                    <div className="flex items-center gap-4 text-xs text-purple-400">
                      <span className="px-2 py-1 bg-purple-700/50 rounded">
                        {game.category}
                      </span>
                      <span className="px-2 py-1 bg-purple-700/50 rounded">
                        {game.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
