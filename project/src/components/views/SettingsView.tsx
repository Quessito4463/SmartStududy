import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { User, Moon, Sun, Globe, Target, Save } from 'lucide-react';

export function SettingsView() {
  const { profile, updateProfile } = useAuth();
  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [studyGoal, setStudyGoal] = useState(profile?.study_goal || '');
  const [theme, setTheme] = useState(profile?.theme || 'dark');
  const [language, setLanguage] = useState(profile?.language || 'es');
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    await updateProfile({
      full_name: fullName,
      phone: phone,
      bio: bio,
      study_goal: studyGoal,
      theme: theme,
      language: language
    } as any);

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-4xl font-bold mb-2">Configuración</h1>
        <p className="text-purple-300">Personaliza tu experiencia de aprendizaje</p>
      </div>

      {saved && (
        <div className="bg-green-500/20 border border-green-500 rounded-lg p-4 text-green-200">
          ✓ Configuración guardada exitosamente
        </div>
      )}

      <div className="space-y-6">
        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50">
          <div className="flex items-center gap-3 mb-6">
            <User className="w-6 h-6 text-purple-400" />
            <h2 className="text-2xl font-bold">Información Personal</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-purple-300 mb-2">
                Nombre Completo
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-purple-800/50 border border-purple-700 rounded-lg px-4 py-3 text-white placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
                placeholder="Tu nombre"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-purple-300 mb-2">
                Teléfono
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-purple-800/50 border border-purple-700 rounded-lg px-4 py-3 text-white placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
                placeholder="+52 123 456 7890"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-purple-300 mb-2">
                Biografía
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full h-24 bg-purple-800/50 border border-purple-700 rounded-lg p-4 text-white placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 resize-none"
                placeholder="Cuéntanos sobre ti..."
              />
            </div>
          </div>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50">
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-6 h-6 text-purple-400" />
            <h2 className="text-2xl font-bold">Meta de Estudio</h2>
          </div>

          <div>
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              ¿Qué quieres lograr?
            </label>
            <input
              type="text"
              value={studyGoal}
              onChange={(e) => setStudyGoal(e.target.value)}
              className="w-full bg-purple-800/50 border border-purple-700 rounded-lg px-4 py-3 text-white placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
              placeholder="Ej: Aprender programación en 6 meses"
            />
          </div>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50">
          <div className="flex items-center gap-3 mb-6">
            <Moon className="w-6 h-6 text-purple-400" />
            <h2 className="text-2xl font-bold">Apariencia</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-purple-300 mb-2">
                Tema
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setTheme('dark')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    theme === 'dark'
                      ? 'border-purple-500 bg-purple-600/20'
                      : 'border-purple-700 bg-purple-800/30 hover:bg-purple-800/50'
                  }`}
                >
                  <Moon className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-center font-semibold">Oscuro</div>
                </button>
                <button
                  onClick={() => setTheme('light')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    theme === 'light'
                      ? 'border-purple-500 bg-purple-600/20'
                      : 'border-purple-700 bg-purple-800/30 hover:bg-purple-800/50'
                  }`}
                >
                  <Sun className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-center font-semibold">Claro</div>
                </button>
              </div>
              <p className="text-sm text-purple-400 mt-2">
                Nota: Actualmente solo está disponible el tema oscuro
              </p>
            </div>
          </div>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-6 h-6 text-purple-400" />
            <h2 className="text-2xl font-bold">Idioma</h2>
          </div>

          <div>
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Idioma de la Interfaz
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full bg-purple-800/50 border border-purple-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
            >
              <option value="es">Español</option>
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="pt">Português</option>
            </select>
            <p className="text-sm text-purple-400 mt-2">
              Nota: Actualmente solo está disponible el español
            </p>
          </div>
        </div>

        <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50">
          <h2 className="text-2xl font-bold mb-6">Estadísticas de Uso</h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="text-sm text-purple-300 mb-1">Tiempo Total de Estudio</div>
              <div className="text-2xl font-bold">
                {Math.floor((profile?.total_study_time || 0) / 60)}h {(profile?.total_study_time || 0) % 60}m
              </div>
            </div>
            <div>
              <div className="text-sm text-purple-300 mb-1">Cuenta Creada</div>
              <div className="text-2xl font-bold">
                {profile?.created_at ? new Date(profile.created_at).toLocaleDateString('es-ES') : 'N/A'}
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold text-lg transition-colors"
        >
          <Save className="w-6 h-6" />
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}
