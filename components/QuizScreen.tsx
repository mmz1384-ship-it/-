
import React from 'react';
import { Question, Difficulty } from '../types';

interface QuizScreenProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  userAnswer: string | null;
  onAnswer: (answer: string) => void;
  onNext: () => void;
}

const getDifficultyClass = (difficulty: Difficulty) => {
  switch (difficulty) {
    case Difficulty.Easy:
      return 'bg-green-500 text-green-900';
    case Difficulty.Medium:
      return 'bg-yellow-500 text-yellow-900';
    case Difficulty.Hard:
      return 'bg-red-500 text-red-900';
  }
};

const QuizScreen: React.FC<QuizScreenProps> = ({
  question,
  questionNumber,
  totalQuestions,
  userAnswer,
  onAnswer,
  onNext,
}) => {
  
  const getButtonClass = (option: string) => {
    if (!userAnswer) {
      return 'bg-slate-700 hover:bg-slate-600';
    }
    if (option === question.correctAnswer) {
      return 'bg-green-600';
    }
    if (option === userAnswer) {
      return 'bg-red-600';
    }
    return 'bg-slate-700 opacity-50 cursor-not-allowed';
  };

  return (
    <div className="bg-slate-800 p-6 sm:p-8 rounded-xl shadow-2xl w-full">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2 text-slate-400">
          <span>سوال {questionNumber} از {totalQuestions}</span>
          <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getDifficultyClass(question.difficulty)}`}>
            {question.difficulty}
          </span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div
            className="bg-cyan-500 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6 text-slate-100 leading-relaxed">{question.question}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => onAnswer(option)}
            disabled={!!userAnswer}
            className={`w-full p-4 rounded-lg text-right font-semibold text-lg transition-colors duration-300 ${getButtonClass(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
      
      {userAnswer && (
        <div className="text-center">
            <div className="mb-4 p-3 rounded-lg bg-slate-900">
                <p className="text-slate-300">پاسخ صحیح:</p>
                <p className="font-bold text-cyan-400 text-lg">{question.correctAnswer}</p>
            </div>
            <button
                onClick={onNext}
                className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-10 rounded-lg text-xl transition-transform transform hover:scale-105"
            >
                {questionNumber === totalQuestions ? 'مشاهده نتایج' : 'سوال بعدی'}
            </button>
        </div>
      )}
    </div>
  );
};

export default QuizScreen;
