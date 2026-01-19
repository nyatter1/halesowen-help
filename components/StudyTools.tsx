
import React, { useState, useEffect } from 'react';
import { generateFlashcards, generateStudyPlan } from '../services/geminiService';
import { Flashcard, StudyPlan } from '../types';

const STORAGE_KEY = 'halesowen_saved_study_plan';

export const StudyTools: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [studyPlan, setStudyPlan] = useState<StudyPlan | null>(null);
  const [loadingType, setLoadingType] = useState<'flash' | 'plan' | null>(null);
  const [hasSavedPlan, setHasSavedPlan] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setHasSavedPlan(true);
  }, []);

  const handleGenFlash = async () => {
    if (!topic) return;
    setLoadingType('flash');
    const cards = await generateFlashcards(topic);
    setFlashcards(cards);
    setLoadingType(null);
  };

  const handleGenPlan = async () => {
    if (!topic) return;
    setLoadingType('plan');
    const plan = await generateStudyPlan(topic, 4);
    setStudyPlan(plan);
    setLoadingType(null);
  };

  const savePlan = () => {
    if (studyPlan) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(studyPlan));
      setHasSavedPlan(true);
      alert('Study plan saved successfully!');
    }
  };

  const loadSavedPlan = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setStudyPlan(JSON.parse(saved));
      alert('Loaded saved study plan.');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Master Your Subjects</h2>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Enter topic (e.g., Biology Cells, Computer Architecture)"
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={handleGenFlash}
              disabled={!!loadingType}
              className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-all text-sm"
            >
              {loadingType === 'flash' ? 'Generating...' : 'Make Flashcards'}
            </button>
            <button
              onClick={handleGenPlan}
              disabled={!!loadingType}
              className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 disabled:opacity-50 transition-all text-sm"
            >
              {loadingType === 'plan' ? 'Generating...' : 'Quick Study Plan'}
            </button>
            {hasSavedPlan && (
              <button
                onClick={loadSavedPlan}
                className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl font-semibold hover:bg-slate-50 transition-all text-sm"
              >
                📂 Load Last Plan
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span className="text-2xl">🗂️</span> AI Flashcards
          </h3>
          {flashcards.length > 0 ? (
            <div className="space-y-4">
              {flashcards.map((card, i) => (
                <div key={i} className="group p-4 bg-slate-50 border border-slate-100 rounded-xl hover:border-indigo-300 transition-colors">
                  <p className="font-semibold text-indigo-900 mb-1">Q: {card.question}</p>
                  <p className="text-slate-600 text-sm hidden group-hover:block animate-in slide-in-from-top-1">
                    A: {card.answer}
                  </p>
                  <p className="text-xs text-slate-400 mt-2 group-hover:hidden italic">Hover to reveal answer</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-40 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-xl">
              <p>No flashcards yet. Type a topic above!</p>
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <span className="text-2xl">📅</span> Daily Focus Plan
            </h3>
            {studyPlan && (
              <button 
                onClick={savePlan}
                className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full font-bold hover:bg-indigo-100"
              >
                💾 Save Plan
              </button>
            )}
          </div>
          {studyPlan ? (
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-indigo-100"></div>
              <div className="space-y-6 relative">
                {studyPlan.tasks.map((task, i) => (
                  <div key={i} className="flex gap-6 items-start">
                    <div className="bg-indigo-600 text-white text-[10px] p-1 rounded-full z-10 mt-1.5 ring-4 ring-white"></div>
                    <div>
                      <span className="text-xs font-bold text-indigo-500 uppercase">{task.time}</span>
                      <p className="text-slate-800 mt-0.5">{task.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-40 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-xl">
              <p>Need a plan? Generate one with the topic above!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
