
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Category, Challenge } from '../types';
import { MOCK_CHALLENGES, CATEGORY_ICONS } from '../constants';

interface Toast {
  id: number;
  type: 'success' | 'error';
  message: string;
}

export const Challenges: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [activeChallenge, setActiveChallenge] = useState<Challenge | null>(null);
  const [flag, setFlag] = useState('');
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const auth = localStorage.getItem('nebula_auth') === 'true';
    const team = localStorage.getItem('nebula_team_name');
    if (!auth) navigate('/auth');
    else if (!team || team === 'Unaligned Voyager') navigate('/team');
  }, [navigate]);

  const addToast = (type: 'success' | 'error', message: string) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const handleTransmit = () => {
    if (flag.trim().toUpperCase() === 'NEBULA{FLAG_CORRECT}') {
      addToast('success', 'FLAG IS CORRECT // +POINTS ADDED');
      setActiveChallenge(null);
      setFlag('');
    } else {
      addToast('error', 'MSG WRONG // INCORRECT FRAGMENT');
    }
  };

  const categories = Object.values(Category);
  const filtered = selectedCategory === 'All' ? MOCK_CHALLENGES : MOCK_CHALLENGES.filter(c => c.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto h-full space-y-10 pb-20">
      {/* Skeleton Model: Side Pop Ups */}
      <div className="fixed top-24 right-8 z-[1000] flex flex-col gap-4">
        {toasts.map(toast => (
          <div 
            key={toast.id} 
            className={`glass-panel p-6 rounded-2xl border-l-4 shadow-2xl animate-in slide-in-from-right-10 duration-300 w-80 backdrop-blur-2xl ${
              toast.type === 'success' ? 'border-cyan-500 bg-cyan-950/20' : 'border-red-500 bg-red-950/20'
            }`}
          >
            <div className="flex justify-between items-start mb-1">
              <span className={`text-[10px] font-black uppercase tracking-widest ${toast.type === 'success' ? 'text-cyan-400' : 'text-red-400'}`}>
                {toast.type === 'success' ? 'Correct' : 'Wrong'}
              </span>
              <button onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} className="text-slate-500 hover:text-white transition-colors">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="2.5"/></svg>
              </button>
            </div>
            <div className="text-[11px] font-mono font-bold text-white leading-relaxed">
              {toast.message}
            </div>
            {toast.type === 'success' && (
              <div className="mt-2 text-[9px] text-cyan-500/80 font-mono italic">GETS POINT AND SIDE POP UP MSG</div>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between border-b border-white/5 pb-8">
        <div>
          <h1 className="text-4xl font-orbitron font-black text-white uppercase tracking-widest">Tactical Challenges</h1>
          <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase">Sector-9 Objective Terminal</p>
        </div>
        <div className="flex flex-wrap gap-2 justify-center mt-6 md:mt-0">
          <button onClick={() => setSelectedCategory('All')} className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase transition-all ${selectedCategory === 'All' ? 'bg-cyan-600 text-white' : 'bg-white/5 text-slate-500 hover:text-white'}`}>All</button>
          {categories.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase transition-all ${selectedCategory === cat ? 'bg-cyan-600 text-white' : 'bg-white/5 text-slate-500 hover:text-white'}`}>{cat}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map(c => (
          <div 
            key={c.id} 
            onClick={() => !c.locked && setActiveChallenge(c)} 
            className={`glass-panel p-8 rounded-[2rem] border transition-all cursor-pointer relative overflow-hidden group ${
              c.locked ? 'opacity-40 grayscale cursor-not-allowed border-white/5' : 'border-white/5 hover:border-cyan-500/50 hover:bg-cyan-950/10'
            }`}
          >
            {c.locked && <div className="absolute top-4 right-4 text-slate-600"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeWidth="2"/></svg></div>}
            <div className="flex justify-between items-start mb-6">
               <div className={c.locked ? 'text-slate-600' : 'text-cyan-400'}>{CATEGORY_ICONS[c.category]}</div>
               <div className="text-right">
                  <div className={`text-xl font-orbitron font-black ${c.locked ? 'text-slate-600' : 'text-white'}`}>{c.points}</div>
                  <div className="text-[8px] text-slate-500 uppercase tracking-widest">Points</div>
               </div>
            </div>
            <h3 className="text-lg font-orbitron font-bold text-white mb-2 uppercase group-hover:text-cyan-400 transition-colors">{c.locked ? 'ENCRYPTED' : c.title}</h3>
            <div className="text-[9px] text-slate-500 font-mono uppercase mb-8">{c.category}</div>
            <button className={`w-full py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${c.locked ? 'bg-white/5 text-slate-700' : 'bg-white/5 text-slate-400 group-hover:bg-cyan-600 group-hover:text-white'}`}>
              {c.locked ? 'Access Denied' : 'Launch Protocol'}
            </button>
          </div>
        ))}
      </div>

      {activeChallenge && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass-panel w-full max-w-lg rounded-[2.5rem] border border-cyan-500/20 overflow-hidden shadow-[0_0_100px_rgba(0,210,255,0.1)]">
            <div className="p-8 border-b border-white/10 flex justify-between items-center bg-cyan-950/20">
               <div>
                 <h2 className="text-xl font-orbitron font-black text-white uppercase tracking-widest">Challenge Module</h2>
                 <p className="text-[9px] text-cyan-500 font-mono font-bold uppercase">Auth ID: {activeChallenge.id}</p>
               </div>
               <button onClick={() => setActiveChallenge(null)} className="p-2 text-slate-500 hover:text-white transition-colors bg-white/5 rounded-lg"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="3"/></svg></button>
            </div>
            <div className="p-10 space-y-8">
               <div className="space-y-3">
                 <div className="inline-block px-3 py-1 bg-cyan-950/30 border border-cyan-500/30 rounded-full text-[9px] font-mono text-cyan-400 font-bold uppercase">{activeChallenge.category}</div>
                 <h3 className="text-2xl font-orbitron font-bold text-white uppercase">{activeChallenge.title}</h3>
                 <p className="text-slate-300 italic text-sm leading-relaxed border-l-2 border-cyan-500/50 pl-6 py-1">"{activeChallenge.description}"</p>
               </div>
               <div className="space-y-4">
                 <div className="relative group">
                   <input 
                     type="text" 
                     value={flag} 
                     onChange={e => setFlag(e.target.value)} 
                     placeholder="NEBULA{...}" 
                     className="w-full bg-black/50 border border-white/10 rounded-xl px-6 py-4 text-white font-mono focus:border-cyan-500 outline-none transition-all placeholder:text-slate-800" 
                   />
                   <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[9px] text-slate-700 font-mono uppercase font-bold group-focus-within:text-cyan-900">Awaiting...</div>
                 </div>
                 <button onClick={handleTransmit} className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold uppercase tracking-widest transition-all shadow-lg shadow-cyan-900/40 transform active:scale-[0.98]">Submit Flag</button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
