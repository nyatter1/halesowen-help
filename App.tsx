
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { AIChatAssistant } from './components/AIChatAssistant';
import { StudyTools } from './components/StudyTools';
import { MentalHealth } from './components/MentalHealth';
import { AppSection } from './types';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.HOME);

  const renderSection = () => {
    switch (currentSection) {
      case AppSection.HOME:
        return (
          <div className="space-y-12 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight">
                Welcome to <span className="text-indigo-600">Halesowen Help</span>
              </h1>
              <p className="text-lg text-slate-600">
                Your digital companion for a successful journey at Halesowen College. 
                Unlock your potential with our smart study tools and supportive community.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <button 
                onClick={() => setCurrentSection(AppSection.STUDY)}
                className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-xl transition-all text-left group"
              >
                <div className="bg-indigo-50 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">📚</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Study Smart</h3>
                <p className="text-slate-500 text-sm">Generate flashcards and automated study plans for your upcoming exams.</p>
              </button>

              <button 
                onClick={() => setCurrentSection(AppSection.AI_CHAT)}
                className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-xl transition-all text-left group"
              >
                <div className="bg-emerald-50 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">🤖</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">AI Helper</h3>
                <p className="text-slate-500 text-sm">Chat with our AI assistant for instant support on any academic query.</p>
              </button>

              <button 
                onClick={() => setCurrentSection(AppSection.WELLBEING)}
                className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-xl transition-all text-left group"
              >
                <div className="bg-rose-50 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:bg-rose-600 group-hover:text-white transition-colors">🌿</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Stay Balanced</h3>
                <p className="text-slate-500 text-sm">Access mental health resources and guided breathing exercises.</p>
              </button>
            </div>

            <div className="bg-indigo-900 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden">
               <div className="relative z-10 max-w-xl">
                 <h2 className="text-3xl font-bold mb-4">Latest News & Events</h2>
                 <ul className="space-y-4">
                    <li className="flex gap-4 items-start">
                      <div className="bg-indigo-700 px-3 py-1 rounded-lg text-xs font-bold uppercase mt-1">Mar 25</div>
                      <div>
                        <p className="font-semibold text-lg">Engineering Showcase 2024</p>
                        <p className="text-indigo-200 text-sm">Join us at Coombs Wood for a display of student excellence.</p>
                      </div>
                    </li>
                    <li className="flex gap-4 items-start">
                      <div className="bg-indigo-700 px-3 py-1 rounded-lg text-xs font-bold uppercase mt-1">Apr 02</div>
                      <div>
                        <p className="font-semibold text-lg">Easter Study Boot Camp</p>
                        <p className="text-indigo-200 text-sm">Intensive revision sessions at Whittingham Library.</p>
                      </div>
                    </li>
                 </ul>
               </div>
               <div className="absolute right-0 bottom-0 top-0 w-1/3 hidden lg:block">
                  <img src="https://picsum.photos/seed/college/600/600" alt="College Student" className="w-full h-full object-cover opacity-30 mix-blend-overlay" />
               </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8 md:p-10 shadow-sm relative overflow-hidden group hover:border-indigo-300 transition-colors">
               <div className="absolute top-0 right-0 p-8 text-indigo-100 opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity">
                  <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V5C14.017 3.89543 14.9124 3 16.017 3H19.017C21.2261 3 23.017 4.79086 23.017 7V15C23.017 18.3137 20.3307 21 17.017 21H14.017ZM1.017 21L1.017 18C1.017 16.8954 1.91243 16 3.017 16H6.017C6.56928 16 7.017 15.5523 7.017 15V9C7.017 8.44772 6.56928 8 6.017 8H3.017C1.91243 8 1.017 7.10457 1.017 6V5C1.017 3.89543 1.91243 3 3.017 3H6.017C8.22614 3 10.017 4.79086 10.017 7V15C10.017 18.3137 7.3307 21 4.017 21H1.017Z" />
                  </svg>
               </div>
               <div className="relative z-10">
                 <p className="text-xl md:text-2xl text-slate-700 leading-relaxed font-medium italic mb-6">
                   "This app was built and managed by <span className="text-indigo-600 font-bold not-italic">Hayden</span>—a college student who struggled to learn. I hope you all enjoy using these tools as much as I enjoyed creating them for our community."
                 </p>
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">H</div>
                   <div>
                     <p className="font-bold text-slate-900">Hayden</p>
                     <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider">Founder, Halesowen Help</p>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        );
      case AppSection.STUDY:
        return <StudyTools />;
      case AppSection.WELLBEING:
        return <MentalHealth />;
      case AppSection.AI_CHAT:
        return <AIChatAssistant />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <Navbar currentSection={currentSection} onNavigate={setCurrentSection} />
      <main className="max-w-7xl mx-auto">
        {renderSection()}
      </main>
      
      <footer className="mt-16 text-center text-slate-400 text-sm border-t border-slate-200 pt-8">
        <div className="flex flex-wrap justify-center gap-6 mb-4">
          <a href="#" className="hover:text-indigo-600 transition-colors font-medium">Campus Map</a>
          <a href="#" className="hover:text-indigo-600 transition-colors font-medium">Academic Calendar</a>
          <a href="#" className="hover:text-indigo-600 transition-colors font-medium">Contact Us</a>
        </div>
        <p>&copy; 2024 Halesowen Help Platform. For Halesowen College Students.</p>
        <p className="mt-2 text-xs uppercase tracking-widest font-bold">Created by Hayden</p>
      </footer>
    </div>
  );
};

export default App;
