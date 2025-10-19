import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase, Course, Lesson } from '../../lib/supabase';
import { BookOpen, Clock, Play, CheckCircle2, ChevronRight, Volume2 } from 'lucide-react';

export function CoursesView() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [progress, setProgress] = useState<Map<string, boolean>>(new Map());
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    loadCourses();
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      loadLessons(selectedCourse.id);
    }
  }, [selectedCourse]);

  const loadCourses = async () => {
    const { data } = await supabase
      .from('courses')
      .select('*')
      .order('order_index');

    if (data) {
      setCourses(data);
      if (user) {
        const { data: progressData } = await supabase
          .from('user_progress')
          .select('lesson_id, completed')
          .eq('user_id', user.id)
          .eq('completed', true);

        if (progressData) {
          const progressMap = new Map();
          progressData.forEach(p => {
            if (p.lesson_id) progressMap.set(p.lesson_id, true);
          });
          setProgress(progressMap);
        }
      }
    }
  };

  const loadLessons = async (courseId: string) => {
    const { data } = await supabase
      .from('lessons')
      .select('*')
      .eq('course_id', courseId)
      .order('order_index');

    if (data) {
      setLessons(data);
      if (data.length > 0) {
        setSelectedLesson(data[0]);
      }
    }
  };

  const markLessonComplete = async (lessonId: string, courseId: string) => {
    if (!user) return;

    const { error } = await supabase
      .from('user_progress')
      .upsert({
        user_id: user.id,
        course_id: courseId,
        lesson_id: lessonId,
        completed: true,
        completed_at: new Date().toISOString(),
        time_spent: 5
      }, {
        onConflict: 'user_id,course_id,lesson_id'
      });

    if (!error) {
      setProgress(new Map(progress.set(lessonId, true)));
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();

      if (isSpeaking) {
        setIsSpeaking(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.9;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  if (selectedCourse && selectedLesson) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              setSelectedCourse(null);
              setSelectedLesson(null);
              window.speechSynthesis.cancel();
              setIsSpeaking(false);
            }}
            className="px-4 py-2 bg-purple-800/50 hover:bg-purple-800 rounded-lg transition-colors"
          >
            ← Volver
          </button>
          <div>
            <h1 className="text-3xl font-bold">{selectedCourse.title}</h1>
            <p className="text-purple-300">{selectedCourse.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">{selectedLesson.title}</h2>
                <button
                  onClick={() => speakText(selectedLesson.content)}
                  className={`p-3 rounded-lg transition-colors ${
                    isSpeaking
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-purple-600 hover:bg-purple-700'
                  }`}
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
              <div className="prose prose-invert max-w-none">
                <p className="text-purple-100 text-lg leading-relaxed whitespace-pre-wrap">
                  {selectedLesson.content}
                </p>
              </div>
              <div className="mt-8 flex gap-4">
                {!progress.get(selectedLesson.id) && (
                  <button
                    onClick={() => markLessonComplete(selectedLesson.id, selectedCourse.id)}
                    className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition-colors flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    Marcar como Completada
                  </button>
                )}
                {progress.get(selectedLesson.id) && (
                  <div className="px-6 py-3 bg-green-600/20 border border-green-600 rounded-lg font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <span className="text-green-400">Completada</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-6 border border-purple-700/50">
            <h3 className="text-xl font-bold mb-4">Lecciones</h3>
            <div className="space-y-2">
              {lessons.map((lesson, index) => (
                <button
                  key={lesson.id}
                  onClick={() => {
                    setSelectedLesson(lesson);
                    window.speechSynthesis.cancel();
                    setIsSpeaking(false);
                  }}
                  className={`w-full text-left p-4 rounded-lg transition-colors ${
                    selectedLesson.id === lesson.id
                      ? 'bg-purple-600'
                      : 'bg-purple-800/30 hover:bg-purple-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      {progress.get(lesson.id) ? (
                        <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-purple-700 flex items-center justify-center text-sm font-semibold flex-shrink-0">
                          {index + 1}
                        </div>
                      )}
                      <span className="font-medium">{lesson.title}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 flex-shrink-0" />
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-purple-700/50">
              <div className="text-sm text-purple-300">
                <p className="mb-2">
                  Progreso: {lessons.filter(l => progress.get(l.id)).length} / {lessons.length}
                </p>
                <div className="w-full bg-purple-800/50 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all"
                    style={{
                      width: `${(lessons.filter(l => progress.get(l.id)).length / lessons.length) * 100}%`
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Cursos Interactivos</h1>
        <p className="text-purple-300">Aprende a tu ritmo con nuestros cursos especializados</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-purple-900/50 backdrop-blur-xl rounded-xl border border-purple-700/50 overflow-hidden hover:border-purple-500 transition-all cursor-pointer group"
            onClick={() => setSelectedCourse(course)}
          >
            <div className="h-48 bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center">
              <BookOpen className="w-16 h-16 text-white/80" />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-purple-700/50 rounded-full text-xs font-semibold">
                  {course.category}
                </span>
                <span className="px-3 py-1 bg-purple-700/50 rounded-full text-xs font-semibold">
                  {course.difficulty}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-purple-300 transition-colors">
                {course.title}
              </h3>
              <p className="text-purple-300 text-sm mb-4">{course.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-purple-400">
                  <Clock className="w-4 h-4" />
                  <span>{course.duration_minutes} min</span>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm font-semibold transition-colors">
                  <Play className="w-4 h-4" />
                  Comenzar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
