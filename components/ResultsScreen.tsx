import React, { useState, useEffect } from 'react';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, totalQuestions, onRestart }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  const [animatedWidth, setAnimatedWidth] = useState(0);

  useEffect(() => {
    // Use requestAnimationFrame to trigger the animation after the component has mounted.
    const frameId = requestAnimationFrame(() => {
      setAnimatedWidth(percentage);
    });
    return () => cancelAnimationFrame(frameId);
  }, [percentage]);


  let message = '';
  if (percentage >= 80) {
    message = 'عالی بود! شما تسلط کامل دارید.';
  } else if (percentage >= 50) {
    message = 'خوب بود! جای پیشرفت وجود دارد.';
  } else {
    message = 'نیاز به تلاش بیشتری دارید. مقاله را دوباره مرور کنید.';
  }

  return (
    <div className="text-center bg-slate-800 p-8 rounded-xl shadow-2xl animate-fade-in">
      <h2 className="text-3xl font-bold mb-4 text-cyan-400">نتایج آزمون</h2>
      <p className="text-slate-300 text-xl mb-6">
        شما به <span className="font-bold text-2xl text-cyan-300">{score}</span> سوال از <span className="font-bold text-2xl text-cyan-300">{totalQuestions}</span> سوال پاسخ صحیح دادید.
      </p>
      <div className="w-full bg-slate-700 rounded-full h-8 mb-4 overflow-hidden">
        <div
          className="bg-gradient-to-r from-cyan-500 to-blue-500 h-8 rounded-full flex items-center justify-center text-lg font-bold text-white transition-width duration-1000 ease-out"
          style={{ width: `${animatedWidth}%` }}
        >
          {animatedWidth > 10 ? `${percentage}%` : ''}
        </div>
      </div>
      <p className="text-lg text-slate-300 mb-8">{message}</p>
      <button
        onClick={onRestart}
        className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-10 rounded-lg text-xl transition-transform transform hover:scale-105"
      >
        آزمون مجدد
      </button>
    </div>
  );
};

export default ResultsScreen;
