import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, Clock } from 'lucide-react';

interface MathQuizGameProps {
  onComplete: (score: number) => void;
  onClose: () => void;
}

export function MathQuizGame({ onComplete }: MathQuizGameProps) {
  const [question, setQuestion] = useState({ num1: 0, num2: 0, operator: '+', answer: 0 });
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    generateQuestion();
  }, []);

  useEffect(() => {
    if (timeLeft > 0 && questionsAnswered < 10) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 || questionsAnswered >= 10) {
      onComplete(score * 10);
    }
  }, [timeLeft, questionsAnswered, score]);

  const generateQuestion = () => {
    const operators = ['+', '-', '*'];
    const operator = operators[Math.floor(Math.random() * operators.length)];
    const num1 = Math.floor(Math.random() * 20) + 1;
    const num2 = Math.floor(Math.random() * 20) + 1;

    let answer = 0;
    switch (operator) {
      case '+':
        answer = num1 + num2;
        break;
      case '-':
        answer = num1 - num2;
        break;
      case '*':
        answer = num1 * num2;
        break;
    }

    setQuestion({ num1, num2, operator, answer });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isCorrect = parseInt(userAnswer) === question.answer;
    setFeedback(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      setQuestionsAnswered(questionsAnswered + 1);
      setUserAnswer('');
      setFeedback(null);

      if (questionsAnswered + 1 < 10) {
        generateQuestion();
      } else {
        onComplete((score + (isCorrect ? 1 : 0)) * 10);
      }
    }, 1000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-purple-900/50 backdrop-blur-xl rounded-xl p-8 border border-purple-700/50">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-bold">Puntos: {score * 10}</div>
            <div className="text-lg text-purple-300">Pregunta {questionsAnswered + 1}/10</div>
          </div>
          <div className="flex items-center gap-2 text-xl">
            <Clock className="w-6 h-6" />
            <span className={timeLeft < 10 ? 'text-red-400' : ''}>{timeLeft}s</span>
          </div>
        </div>

        <div className="text-center mb-8">
          <div className="text-6xl font-bold mb-8">
            {question.num1} {question.operator} {question.num2} = ?
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="number"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              className="w-full max-w-xs mx-auto bg-purple-800/50 border border-purple-700 rounded-lg px-6 py-4 text-center text-3xl text-white placeholder-purple-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
              placeholder="?"
              autoFocus
              disabled={feedback !== null}
            />

            {feedback && (
              <div className={`flex items-center justify-center gap-2 text-xl ${
                feedback === 'correct' ? 'text-green-400' : 'text-red-400'
              }`}>
                {feedback === 'correct' ? (
                  <>
                    <CheckCircle2 className="w-6 h-6" />
                    <span>¡Correcto!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-6 h-6" />
                    <span>Incorrecto. La respuesta era {question.answer}</span>
                  </>
                )}
              </div>
            )}

            {!feedback && (
              <button
                type="submit"
                disabled={!userAnswer}
                className="px-8 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
              >
                Responder
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
