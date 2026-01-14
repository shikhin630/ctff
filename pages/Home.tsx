
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_TEAMS } from '../constants';

export const Home: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [pilotName, setPilotName] = useState('');

  useEffect(() => {
    setIsLoggedIn(localStorage.getItem('nebula_auth') === 'true');
    setPilotName(localStorage.getItem('nebula_pilot_name') || '');
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-6 text-center animate-in fade-in duration-1000">
      <div className="max-w-5xl space-y-8">
        <div className="inline-block px-4 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-400 mb-4 animate-in slide-in-from-top-4 duration-700">
          Mission Protocol 2025
        </div>
        
        <h1 className="text-6xl md:text-8xl font-orbitron font-black text-white leading-tight tracking-tight">
          THE FUTURE OF<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">INTELLECTUAL BREACH.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
          The galaxy's most sophisticated capture-the-flag platform. Engineered for elite tactical intelligence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-12">
          {isLoggedIn ? (
            <Link to="/challenges" className="px-10 py-4 bg-white text-black rounded-full font-bold text-sm tracking-wide apple-button shadow-2xl">
              Enter Mission Control
            </Link>
          ) : (
            <Link to="/auth" className="px-10 py-4 bg-white text-black rounded-full font-bold text-sm tracking-wide apple-button shadow-2xl">
              Initiate Enrollment
            </Link>
          )}
          <Link to="/scoreboard" className="group flex items-center gap-2 text-cyan-400 font-semibold hover:text-white transition-colors text-lg">
            View Leaderboard
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeWidth="2.5"/></svg>
          </Link>
        </div>
      </div>

      <div className="mt-32 w-full max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "Quantum Security", desc: "Bypass ultra-secure protocols using next-gen exploits." },
          { title: "Real-time Intel", desc: "Track every solve with zero-latency telemetry." },
          { title: "Elite Fleets", desc: "Collaborate with the finest minds in the quadrant." }
        ].map((feat, i) => (
          <div key={i} className="glass-panel p-10 rounded-[2.5rem] text-left border border-white/5 hover:border-white/10 transition-all">
             <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
             <p className="text-slate-500 leading-relaxed font-medium">{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
