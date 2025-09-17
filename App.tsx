
import React, { useState, useCallback } from 'react';
import { quizQuestions } from './data/quizData';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import { GameState } from './types';

function App() {
  const [gameState, setGameState] = useState<GameState>(GameState.Welcome);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>(new Array(quizQuestions.length).fill(null));

  const startQuiz = useCallback(() => {
    setGameState(GameState.Playing);
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswers(new Array(quizQuestions.length).fill(null));
  }, []);

  const handleAnswer = useCallback((answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);

    if (answer === quizQuestions[currentQuestionIndex].correctAnswer) {
      setScore(prevScore => prevScore + 1);
    }
  }, [currentQuestionIndex, userAnswers]);

  const handleNextQuestion = useCallback(() => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      setGameState(GameState.Finished);
    }
  }, [currentQuestionIndex]);

  const renderContent = () => {
    switch (gameState) {
      case GameState.Playing:
        return (
          <QuizScreen
            question={quizQuestions[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={quizQuestions.length}
            userAnswer={userAnswers[currentQuestionIndex]}
            onAnswer={handleAnswer}
            onNext={handleNextQuestion}
          />
        );
      case GameState.Finished:
        return (
          <ResultsScreen
            score={score}
            totalQuestions={quizQuestions.length}
            onRestart={startQuiz}
          />
        );
      case GameState.Welcome:
      default:
        return <WelcomeScreen onStart={startQuiz} />;
    }
  };

  return (
    <div className="bg-slate-900 text-white min-h-screen flex flex-col items-center justify-center p-4">
       <div className="w-full max-w-2xl mx-auto">
        {renderContent()}
       </div>
    </div>
  );
}

export default App;
