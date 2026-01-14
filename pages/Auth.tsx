
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const Auth: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLogin, setIsLogin] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  
  // Registration States from Skeleton Model
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');

  useEffect(() => {
    if (localStorage.getItem('nebula_auth') === 'true') {
      navigate('/');
      return;
    }
    setShouldRender(true);
    const state = location.state as { mode?: 'login' | 'register' };
    if (state?.mode === 'login') setIsLogin(true);
    else if (state?.mode === 'register') setIsLogin(false);
  }, [location, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('nebula_auth', 'true');
    localStorage.setItem('nebula_pilot_name', name || 'Pilot');
    localStorage.setItem('nebula_college', college);
    if (!localStorage.getItem('nebula_team_name')) {
      localStorage.setItem('nebula_team_name', 'Unaligned Voyager');
    }
    navigate('/team');
  };

  if (!shouldRender) return null;

  return (
    <div className="max-w-2xl mx-auto py-12 flex flex-col items-center animate-in fade-in slide-in-from-bottom-10 duration-700">
      <div className="glass-panel w-full p-12 rounded-[3rem] border border-white/5 relative overflow-hidden bg-slate-900/60 shadow-2xl">
        <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 blur-[80px]"></div>
        
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl flex items-center justify-center text-cyan-400 mx-auto mb-6 shadow-lg shadow-cyan-900/20">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" /></svg>
          </div>
          <h1 className="text-3xl font-orbitron font-black text-white tracking-widest uppercase">
            {isLogin ? 'Station Access' : 'Initial Enlistment'}
          </h1>
          <p className="text-[10px] text-slate-500 font-mono tracking-[0.2em] mt-2 uppercase font-bold">
            {isLogin ? 'Synchronize your tactical credentials' : 'Complete pilot profile for sector boarding'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest ml-1">Pilot Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full glass-panel bg-white/5 border-white/10 rounded-xl px-6 py-4 text-white focus:border-cyan-500 outline-none transition-all" 
                placeholder="Name" required 
              />
            </div>

            {!isLogin && (
              <div className="space-y-2">
                <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest ml-1">Phone Number</label>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full glass-panel bg-white/5 border-white/10 rounded-xl px-6 py-4 text-white focus:border-cyan-500 outline-none transition-all" 
                  placeholder="+X XXX-XXX-XXXX" required 
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest ml-1">Email Uplink</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full glass-panel bg-white/5 border-white/10 rounded-xl px-6 py-4 text-white focus:border-cyan-500 outline-none transition-all" 
                placeholder="email@nebula.io" required 
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest ml-1">College Name</label>
              <input 
                type="text" 
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="w-full glass-panel bg-white/5 border-white/10 rounded-xl px-6 py-4 text-white focus:border-cyan-500 outline-none transition-all" 
                placeholder="University" required 
              />
            </div>
          </div>

          {!isLogin && (
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest ml-1">Access Key (Password)</label>
              <input type="password" className="w-full glass-panel bg-white/5 border-white/10 rounded-xl px-6 py-4 text-white focus:border-cyan-500 outline-none transition-all" placeholder="••••••••" required />
            </div>
          )}

          <button type="submit" className="w-full py-5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-2xl font-bold uppercase tracking-widest shadow-xl transition-all group">
            {isLogin ? 'Initiate Login' : 'Create Account'} 
          </button>
        </form>

        <div className="mt-8 text-center border-t border-white/5 pt-6">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-[10px] text-cyan-500 font-black uppercase tracking-widest hover:text-white transition-colors"
          >
            {isLogin ? "Need a profile? Register here" : "Already have a profile? Login here"}
          </button>
        </div>
      </div>
    </div>
  );
};
