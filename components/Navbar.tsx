
import React from 'react';
import { AppSection } from '../types';

interface NavbarProps {
  currentSection: AppSection;
  onNavigate: (section: AppSection) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentSection, onNavigate }) => {
  const navItems = [
    { id: AppSection.HOME, label: 'Home', icon: '🏠' },
    { id: AppSection.STUDY, label: 'Study Tools', icon: '📚' },
    { id: AppSection.WELLBEING, label: 'Wellbeing', icon: '🌿' },
    { id: AppSection.AI_CHAT, label: 'AI Helper', icon: '🤖' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate(AppSection.HOME)}
              className="flex items-center hover:opacity-80 transition-opacity"
            >
              <img 
                src="https://i.ibb.co/Nd2n7zzK/download.png" 
                alt="Halesowen College Logo" 
                className="h-10 object-contain"
              />
              <span className="ml-3 font-bold text-xl text-indigo-900 tracking-tight hidden lg:block border-l border-slate-200 pl-3">
                Halesowen Help
              </span>
            </button>
          </div>
          
          <div className="flex space-x-1 sm:space-x-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-1 sm:gap-2
                  ${currentSection === item.id 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
              >
                <span>{item.icon}</span>
                <span className="hidden md:block">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
