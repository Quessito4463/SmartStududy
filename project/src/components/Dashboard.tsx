import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  Home, BookOpen, Gamepad2, Wrench, FileText, Library,
  FolderKanban, Search, Settings, LogOut, BarChart3, Code
} from 'lucide-react';
import { HomeView } from './views/HomeView';
import { CoursesView } from './views/CoursesView';
import { GamesView } from './views/GamesView';
import { ToolsView } from './views/ToolsView';
import { NotesView } from './views/NotesView';
import { LibraryView } from './views/LibraryView';
import { ProjectsView } from './views/ProjectsView';
import { SearchView } from './views/SearchView';
import { SettingsView } from './views/SettingsView';
import { ProgressView } from './views/ProgressView';
import { HtmlEditorView } from './views/HtmlEditorView';
import { supabase } from '../lib/supabase';

type ViewType = 'home' | 'courses' | 'games' | 'tools' | 'notes' | 'library' | 'projects' | 'search' | 'settings' | 'progress' | 'html-editor';

export function Dashboard() {
  const { user, profile, signOut } = useAuth();
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const trackStudyTime = () => {
      if (user && profile) {
        const interval = setInterval(async () => {
          await supabase
            .from('profiles')
            .update({
              total_study_time: (profile.total_study_time || 0) + 1,
              updated_at: new Date().toISOString()
            })
            .eq('id', user.id);
        }, 60000);

        return () => clearInterval(interval);
      }
    };

    const cleanup = trackStudyTime();
    return cleanup;
  }, [user, profile]);

  const menuItems = [
    { id: 'home' as ViewType, label: 'Inicio', icon: Home },
    { id: 'progress' as ViewType, label: 'Mi Progreso', icon: BarChart3 },
    { id: 'courses' as ViewType, label: 'Cursos', icon: BookOpen },
    { id: 'games' as ViewType, label: 'Juegos', icon: Gamepad2 },
    { id: 'tools' as ViewType, label: 'Herramientas', icon: Wrench },
    { id: 'notes' as ViewType, label: 'Notas', icon: FileText },
    { id: 'library' as ViewType, label: 'Biblioteca', icon: Library },
    { id: 'projects' as ViewType, label: 'Proyectos', icon: FolderKanban },
    { id: 'html-editor' as ViewType, label: 'Editor HTML', icon: Code },
    { id: 'search' as ViewType, label: 'Buscador', icon: Search },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView onNavigate={setCurrentView} />;
      case 'progress':
        return <ProgressView />;
      case 'courses':
        return <CoursesView />;
      case 'games':
        return <GamesView />;
      case 'tools':
        return <ToolsView />;
      case 'notes':
        return <NotesView />;
      case 'library':
        return <LibraryView />;
      case 'projects':
        return <ProjectsView />;
      case 'html-editor':
        return <HtmlEditorView />;
      case 'search':
        return <SearchView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <HomeView onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-purple-900 to-purple-950 text-white">
      <div className="flex h-screen overflow-hidden">
        <aside className={`bg-purple-950/80 backdrop-blur-xl border-r border-purple-700/50 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
          <div className="p-4 border-b border-purple-700/50">
            <div className="flex items-center justify-between">
              {sidebarOpen && (
                <div>
                  <h2 className="text-xl font-bold text-purple-200">SmartEstudy</h2>
                  <p className="text-xs text-purple-400">{profile?.full_name}</p>
                </div>
              )}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-purple-800/50 rounded-lg transition-colors"
              >
                <BookOpen className="w-5 h-5" />
              </button>
            </div>
          </div>

          <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-180px)]">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  currentView === item.id
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'text-purple-300 hover:bg-purple-800/50 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            ))}
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-purple-700/50 space-y-2">
            <button
              onClick={() => setCurrentView('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                currentView === 'settings'
                  ? 'bg-purple-600 text-white'
                  : 'text-purple-300 hover:bg-purple-800/50'
              }`}
            >
              <Settings className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="text-sm">Configuración</span>}
            </button>
            <button
              onClick={() => signOut()}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-purple-300 hover:bg-red-500/20 hover:text-red-300 transition-all"
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="text-sm">Cerrar Sesión</span>}
            </button>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto">
          <div className="p-8">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
}
