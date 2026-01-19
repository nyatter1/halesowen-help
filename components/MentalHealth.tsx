
import React, { useState, useEffect } from 'react';

export const MentalHealth: React.FC = () => {
  const [breathStage, setBreathStage] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [counter, setCounter] = useState(4);

  useEffect(() => {
    const timer = setInterval(() => {
      setCounter((prev) => {
        if (prev === 1) {
          if (breathStage === 'Inhale') {
            setBreathStage('Hold');
            return 4;
          }
          if (breathStage === 'Hold') {
            setBreathStage('Exhale');
            return 4;
          }
          if (breathStage === 'Exhale') {
            setBreathStage('Inhale');
            return 4;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [breathStage]);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900">Your Wellbeing Matters</h2>
        <p className="text-slate-600 mt-2">Take a moment to center yourself amidst the college bustle.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-indigo-50 flex flex-col items-center justify-center space-y-8">
          <div className="relative">
            <div className={`w-48 h-48 rounded-full border-4 border-indigo-100 flex items-center justify-center transition-all duration-1000 transform ${
              breathStage === 'Inhale' ? 'scale-110 bg-indigo-50' : 
              breathStage === 'Hold' ? 'scale-105 bg-indigo-100' : 'scale-95 bg-white'
            }`}>
              <div className="text-center">
                <span className="block text-2xl font-bold text-indigo-600 uppercase tracking-widest">{breathStage}</span>
                <span className="text-4xl font-light text-slate-400">{counter}</span>
              </div>
            </div>
          </div>
          <p className="text-slate-500 text-sm text-center">Practice box breathing for 2 minutes to reduce exam stress.</p>
        </div>

        <div className="space-y-4">
          <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
            <h4 className="font-bold text-emerald-900 flex items-center gap-2">
              <span>🌟</span> Daily Affirmation
            </h4>
            <p className="text-emerald-800 mt-2 italic">"I am more than my grades. My effort is valuable, and I am learning more every single day."</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-900 mb-4">Quick Support Links</h4>
            <div className="space-y-3">
              {[
                { title: 'Student Support Hub', link: '#' },
                { title: '24/7 Mental Health Hotline', link: '#' },
                { title: 'College Chaplaincy', link: '#' },
                { title: 'Exam Stress Workshop', link: '#' },
              ].map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.link}
                  className="block p-3 bg-slate-50 rounded-xl hover:bg-indigo-600 hover:text-white transition-all group"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{item.title}</span>
                    <span className="opacity-0 group-hover:opacity-100">→</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
