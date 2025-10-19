import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { BarChart3, Clock, Trophy, Target, TrendingUp, Award } from 'lucide-react';

export function ProgressView() {
  const { user, profile } = useAuth();
  const [stats, setStats] = useState({
    totalCourses: 0,
    completedCourses: 0,
    totalGames: 0,
    gamesPlayed: 0,
    studyTime: 0,
    averageScore: 0
  });

  const [recentActivity, setRecentActivity] = useState<any[]>([]);

  useEffect(() => {
    loadProgress();
  }, [user]);

  const loadProgress = async () => {
    if (!user) return;

    const { data: courses } = await supabase.from('courses').select('id');
    const { data: progress } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', user.id);

    const { data: games } = await supabase.from('games').select('id');
    const { data: gameScores } = await supabase
      .from('game_scores')
      .select('*')
      .eq('user_id', user.id);

    const completedCourses = progress?.filter(p => p.completed).length || 0;
    const totalTime = progress?.reduce((sum, p) => sum + (p.time_spent || 0), 0) || 0;
    const avgScore = gameScores?.length
      ? gameScores.reduce((sum, s) => sum + s.score, 0) / gameScores.length
      : 0;

    setStats({
      totalCourses: courses?.length || 0,
      completedCourses,
      totalGames: games?.length || 0,
      gamesPlayed: gameScores?.length || 0,
      studyTime: totalTime + (profile?.total_study_time || 0),
      averageScore: Math.round(avgScore)
    });

    if (progress) {
      setRecentActivity(progress.slice(0, 5));
    }
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 24) {
      const days = Math.floor(hours / 24);
      const remainingHours = hours % 24;
      return `${days}d ${remainingHours}h`;
    }
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const progressPercentage = stats.totalCourses > 0
    ? Math.round((stats.completedCourses / stats.totalCourses) * 100)
    : 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Mi Progreso</h1>
        <p className="text-purple-300">Seguimiento completo de tu aprendizaje</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-600 p-3 rounded-lg">
              <Target className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          <p className="text-purple-300 text-sm mb-1">Progreso General</p>
          <p className="text-3xl font-bold mb-2">{progressPercentage}%</p>
          <div className="w-full bg-purple-800/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-600 p-3 rounded-lg">
              <BarChart3 className="w-6 h-6" />
            </div>
            <Award className="w-5 h-5 text-yellow-400" />
          </div>
          <p className="text-purple-300 text-sm mb-1">Cursos Completados</p>
          <p className="text-3xl font-bold">
            {stats.completedCourses} / {stats.totalCourses}
          </p>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-600 p-3 rounded-lg">
              <Clock className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-purple-300 text-sm mb-1">Tiempo Total de Estudio</p>
          <p className="text-3xl font-bold">{formatTime(stats.studyTime)}</p>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-600 p-3 rounded-lg">
              <Trophy className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5 text-purple-400" />
          </div>
          <p className="text-purple-300 text-sm mb-1">Juegos Completados</p>
          <p className="text-3xl font-bold">
            {stats.gamesPlayed} / {stats.totalGames}
          </p>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-600 p-3 rounded-lg">
              <Award className="w-6 h-6" />
            </div>
            <Trophy className="w-5 h-5 text-yellow-400" />
          </div>
          <p className="text-purple-300 text-sm mb-1">Puntuación Promedio</p>
          <p className="text-3xl font-bold">{stats.averageScore}</p>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-600 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6" />
            </div>
            <Target className="w-5 h-5 text-green-400" />
          </div>
          <p className="text-purple-300 text-sm mb-1">Nivel Actual</p>
          <p className="text-3xl font-bold">
            {Math.floor(stats.completedCourses / 2) + 1}
          </p>
        </div>
      </div>

      <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
        <h2 className="text-2xl font-bold mb-6">Logros Desbloqueados</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.completedCourses >= 1 && (
            <div className="bg-purple-800/30 rounded-lg p-4 text-center">
              <div className="bg-yellow-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-8 h-8 text-yellow-400" />
              </div>
              <p className="font-semibold text-sm">Primer Curso</p>
              <p className="text-xs text-purple-300 mt-1">Completaste tu primer curso</p>
            </div>
          )}
          {stats.gamesPlayed >= 5 && (
            <div className="bg-purple-800/30 rounded-lg p-4 text-center">
              <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <Trophy className="w-8 h-8 text-blue-400" />
              </div>
              <p className="font-semibold text-sm">Jugador Activo</p>
              <p className="text-xs text-purple-300 mt-1">Jugaste 5 juegos</p>
            </div>
          )}
          {stats.studyTime >= 60 && (
            <div className="bg-purple-800/30 rounded-lg p-4 text-center">
              <div className="bg-green-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="w-8 h-8 text-green-400" />
              </div>
              <p className="font-semibold text-sm">Dedicación</p>
              <p className="text-xs text-purple-300 mt-1">1 hora de estudio</p>
            </div>
          )}
          {stats.completedCourses >= 5 && (
            <div className="bg-purple-800/30 rounded-lg p-4 text-center">
              <div className="bg-purple-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <Target className="w-8 h-8 text-purple-400" />
              </div>
              <p className="font-semibold text-sm">Experto</p>
              <p className="text-xs text-purple-300 mt-1">5 cursos completados</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
