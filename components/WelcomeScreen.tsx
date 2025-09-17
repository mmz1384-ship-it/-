
import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="text-center bg-slate-800 p-8 rounded-xl shadow-2xl animate-fade-in">
      <h1 className="text-4xl font-bold mb-4 text-cyan-400">آزمون ماهیت حساب‌ها</h1>
      <p className="text-slate-300 text-lg mb-8">
        دانش خود را در زمینه ماهیت حساب‌های حسابداری به چالش بکشید.
        <br />
        این آزمون شامل سوالاتی در سه سطح آسان، متوسط و سخت است.
      </p>
      <button
        onClick={onStart}
        className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-10 rounded-lg text-xl transition-transform transform hover:scale-105"
      >
        شروع آزمون
      </button>
    </div>
  );
};

export default WelcomeScreen;
