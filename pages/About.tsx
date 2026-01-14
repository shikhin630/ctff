
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface IntelBlock {
  title: string;
  id: string;
  content: string;
  meta: string;
}

export const About: React.FC = () => {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState('event');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const section = params.get('section');
    if (section && blocks[section]) {
      setActiveSection(section);
    }
  }, [location]);

  const blocks: Record<string, IntelBlock> = {
    event: {
      id: 'event',
      title: "About Event",
      meta: "Protocol: NEBULA-2025",
      content: "Nebula CTF is a premier interstellar security exercise designed to test the limits of tactical digital engagement. Over 48 hours, pilots from across the galaxy compete in complex simulated environments to secure critical data fragments."
    },
    organizers: {
      id: 'organizers',
      title: "About Organizers",
      meta: "Council: Sector-9 High Command",
      content: "The exercise is hosted by the Sector-9 High Command in collaboration with the Interstellar Security Bureau. Our team consists of elite security researchers and planetary defense engineers committed to galactic stability."
    },
    team: {
      id: 'team',
      title: "About Team",
      meta: "Unit: Deep Space Development",
      content: "The platform itself was engineered by the Deep Space Development unit, a collective of UI/UX specialists and backend architects focused on creating high-latency resistant neural links for competition."
    },
    college: {
      id: 'college',
      title: "About College",
      meta: "Academy: Zenith Prime University",
      content: "Zenith Prime University is the galaxy's leading institution for Cyber-Tactical Engineering. This year's event is hosted within their virtualized quadrant as part of the Annual Security Symposium."
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row items-center justify-between border-b border-white/5 pb-8 gap-6">
        <div>
          <h1 className="text-4xl font-orbitron font-black text-white uppercase tracking-widest">System Intelligence</h1>
          <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase">Restricted Intel Access // Auth Level 3</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/5">
          {Object.keys(blocks).map(key => (
            <button 
              key={key} 
              onClick={() => setActiveSection(key)}
              className={`px-5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                activeSection === key ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/40' : 'text-slate-500 hover:text-white'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {Object.values(blocks).map((block) => (
          <div 
            key={block.id}
            onClick={() => setActiveSection(block.id)}
            className={`glass-panel p-10 rounded-[2.5rem] border transition-all cursor-pointer group ${
              activeSection === block.id ? 'border-cyan-500/50 bg-cyan-950/20 shadow-2xl shadow-cyan-900/10 scale-[1.02]' : 'border-white/5 hover:border-white/10 opacity-70 hover:opacity-100'
            }`}
          >
            <div className="text-[10px] font-mono text-cyan-500 mb-4 font-black tracking-widest uppercase">
              {block.meta}
            </div>
            <h2 className="text-2xl font-orbitron font-bold text-white mb-6 uppercase group-hover:text-cyan-400 transition-colors">
              {block.title}
            </h2>
            <p className="text-slate-400 leading-relaxed font-light text-sm italic">
              "{block.content}"
            </p>
            <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[9px] font-mono text-slate-600 uppercase font-bold">Awaiting further intel...</span>
              <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
