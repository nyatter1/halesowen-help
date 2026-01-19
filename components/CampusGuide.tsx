
import React, { useState } from 'react';

const buildings = [
  { id: 'whittingham', name: 'Whittingham Campus', info: 'Main hub for Vocational studies and University Centre.', services: ['Library', 'Student Support', 'Cafe'] },
  { id: 'shenstone', name: 'Shenstone House', info: 'Center for A-Levels, Humanities, and Creative Arts.', services: ['Drama Studio', 'Science Labs', 'Art Studios'] },
  { id: 'coombs', name: 'Coombs Wood', info: 'Advanced Engineering and Technology workshops.', services: ['CAD Labs', 'Engineering Suite', 'IT Labs'] },
];

export const CampusGuide: React.FC = () => {
  const [selected, setSelected] = useState(buildings[0]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-300">
      <div className="flex flex-col md:flex-row">
        <div className="w-full md:w-1/3 border-r border-slate-100">
          <div className="p-6 bg-slate-50 border-b border-slate-100">
            <h3 className="font-bold text-lg text-slate-900">Campus Locations</h3>
            <p className="text-sm text-slate-500">Find where you need to be.</p>
          </div>
          <div className="p-2">
            {buildings.map((b) => (
              <button
                key={b.id}
                onClick={() => setSelected(b)}
                className={`w-full text-left p-4 rounded-xl transition-all mb-1 ${
                  selected.id === b.id 
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <p className="font-semibold">{b.name}</p>
                <p className="text-xs opacity-70">Tap for details</p>
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex-1 p-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-indigo-100 p-3 rounded-2xl">
                <span className="text-2xl">📍</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{selected.name}</h2>
                <p className="text-indigo-600 font-medium">Halesowen College</p>
              </div>
            </div>
            
            <p className="text-slate-600 text-lg mb-8">{selected.info}</p>
            
            <h4 className="font-bold text-slate-900 mb-3">Available Services:</h4>
            <div className="flex flex-wrap gap-2 mb-8">
              {selected.services.map((s) => (
                <span key={s} className="px-4 py-2 bg-slate-100 rounded-full text-sm font-medium text-slate-700">
                  {s}
                </span>
              ))}
            </div>

            <div className="bg-slate-100 rounded-2xl h-64 w-full flex items-center justify-center relative overflow-hidden">
               {/* Visual Mock Map representation */}
               <div className="absolute inset-0 opacity-20 pointer-events-none">
                  <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
               </div>
               <div className="text-center z-10 px-6">
                 <p className="text-slate-500 font-medium italic">Interactive map for {selected.name} would appear here</p>
                 <p className="text-xs text-slate-400 mt-2">Integrating with campus spatial data...</p>
                 <button className="mt-4 px-6 py-2 bg-white rounded-lg shadow-sm text-indigo-600 font-bold border border-indigo-100">
                    Get Directions
                 </button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
