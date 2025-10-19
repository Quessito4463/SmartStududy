import React, { useState } from 'react';
import { ArrowRightLeft, Volume2 } from 'lucide-react';

const dictionary: { [key: string]: string } = {
  'hello': 'hola',
  'goodbye': 'adiós',
  'please': 'por favor',
  'thank you': 'gracias',
  'yes': 'sí',
  'no': 'no',
  'good morning': 'buenos días',
  'good afternoon': 'buenas tardes',
  'good night': 'buenas noches',
  'how are you': 'cómo estás',
  'what is your name': 'cómo te llamas',
  'my name is': 'me llamo',
  'nice to meet you': 'mucho gusto',
  'excuse me': 'disculpe',
  'sorry': 'lo siento',
  'help': 'ayuda',
  'water': 'agua',
  'food': 'comida',
  'house': 'casa',
  'family': 'familia',
  'friend': 'amigo',
  'love': 'amor',
  'time': 'tiempo',
  'day': 'día',
  'night': 'noche',
  'book': 'libro',
  'student': 'estudiante',
  'teacher': 'profesor',
  'school': 'escuela',
  'computer': 'computadora',
  'phone': 'teléfono',
  'hola': 'hello',
  'adiós': 'goodbye',
  'por favor': 'please',
  'gracias': 'thank you',
  'sí': 'yes',
  'buenos días': 'good morning',
  'buenas tardes': 'good afternoon',
  'buenas noches': 'good night',
  'cómo estás': 'how are you',
  'cómo te llamas': 'what is your name',
  'me llamo': 'my name is',
  'mucho gusto': 'nice to meet you',
  'disculpe': 'excuse me',
  'lo siento': 'sorry',
  'ayuda': 'help',
  'agua': 'water',
  'comida': 'food',
  'casa': 'house',
  'familia': 'family',
  'amigo': 'friend',
  'amor': 'love',
  'tiempo': 'time',
  'día': 'day',
  'noche': 'night',
  'libro': 'book',
  'estudiante': 'student',
  'profesor': 'teacher',
  'escuela': 'school',
  'computadora': 'computer',
  'teléfono': 'phone'
};

export function Translator() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [fromLang, setFromLang] = useState<'es' | 'en'>('es');

  const handleTranslate = () => {
    const textToTranslate = inputText.toLowerCase().trim();

    if (!textToTranslate) {
      setOutputText('');
      return;
    }

    const translation = dictionary[textToTranslate];

    if (translation) {
      setOutputText(translation);
    } else {
      const words = textToTranslate.split(' ');
      const translatedWords = words.map(word => dictionary[word] || word);
      setOutputText(translatedWords.join(' '));
    }
  };

  const handleSwapLanguages = () => {
    setFromLang(fromLang === 'es' ? 'en' : 'es');
    setInputText(outputText);
    setOutputText(inputText);
  };

  const speakText = (text: string, lang: string) => {
    if ('speechSynthesis' in window && text) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'es' ? 'es-ES' : 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50">
        <h2 className="text-3xl font-bold mb-8">Traductor Español ⇄ Inglés</h2>

        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="px-6 py-2 bg-purple-700 rounded-lg font-semibold">
            {fromLang === 'es' ? 'Español' : 'English'}
          </div>
          <button
            onClick={handleSwapLanguages}
            className="p-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
          >
            <ArrowRightLeft className="w-6 h-6" />
          </button>
          <div className="px-6 py-2 bg-purple-700 rounded-lg font-semibold">
            {fromLang === 'es' ? 'English' : 'Español'}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-purple-300">
                Texto Original
              </label>
              <button
                onClick={() => speakText(inputText, fromLang)}
                disabled={!inputText}
                className="p-2 bg-purple-700 hover:bg-purple-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                if (!e.target.value) setOutputText('');
              }}
              className="w-full h-64 bg-purple-800/50 border border-purple-700 rounded-lg p-4 text-white placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 resize-none"
              placeholder={fromLang === 'es' ? 'Escribe en español...' : 'Type in English...'}
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-purple-300">
                Traducción
              </label>
              <button
                onClick={() => speakText(outputText, fromLang === 'es' ? 'en' : 'es')}
                disabled={!outputText}
                className="p-2 bg-purple-700 hover:bg-purple-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <div className="w-full h-64 bg-purple-950/50 border border-purple-700 rounded-lg p-4 text-white overflow-y-auto">
              {outputText || <span className="text-purple-400">La traducción aparecerá aquí...</span>}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <button
            onClick={handleTranslate}
            disabled={!inputText}
            className="w-full px-8 py-4 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold text-lg transition-colors"
          >
            Traducir
          </button>
        </div>

        <div className="mt-6 p-4 bg-purple-800/30 rounded-lg">
          <p className="text-sm text-purple-300">
            <strong>Palabras y frases disponibles:</strong> hello, goodbye, thank you, good morning,
            water, food, house, family, friend, book, student, teacher, school, computer, phone, y más.
          </p>
        </div>
      </div>
    </div>
  );
}
