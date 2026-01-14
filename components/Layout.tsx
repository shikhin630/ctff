
import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MOCK_TEAMS, MISSION_LOGS } from '../constants';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('nebula_auth') === 'true');
  const [playerName, setPlayerName] = useState(localStorage.getItem('nebula_pilot_name') || 'Pilot');
  const [teamName, setTeamName] = useState(localStorage.getItem('nebula_team_name') || 'Unaligned');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync team stats
  const currentTeam = MOCK_TEAMS.find(t => t.name === teamName) || {
    rank: 'N/A',
    anomaliesResolved: '0 / 45',
    points: 0
  };

  useEffect(() => {
    const sync = () => {
      const auth = localStorage.getItem('nebula_auth') === 'true';
      setIsLoggedIn(auth);
      setPlayerName(localStorage.getItem('nebula_pilot_name') || 'Pilot');
      const team = localStorage.getItem('nebula_team_name');
      setTeamName(team && team !== 'Unaligned Voyager' ? team : 'Unaligned');
    };
    const interval = setInterval(sync, 1000);
    
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      clearInterval(interval);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setIsProfileOpen(false);
    navigate('/');
  };

  const hasTeamAccess = isLoggedIn && localStorage.getItem('nebula_team_name') !== 'Unaligned Voyager';

  const navItems = [
    { label: 'Home', path: '/', protected: false },
    { label: 'Challenges', path: '/challenges', protected: true },
    { label: 'Scoreboard', path: '/scoreboard', protected: false },
    { 
      label: 'Intel', 
      path: '/intel', 
      protected: true,
      dropdown: [
        { label: 'About Event', section: 'event' },
        { label: 'About Organizers', section: 'organizers' },
        { label: 'About Team', section: section => 'team' },
        { label: 'About College', section: 'college' },
      ]
    },
  ];

  return (
    <div className="h-screen flex flex-col relative z-10 overflow-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 blur-[120px] rounded-full animate-pulse [animation-delay:2s]"></div>
      </div>

      <header className="h-20 glass-panel border-b border-white/5 flex items-center justify-between px-10 flex-shrink-0 z-[100]">
        <div className="flex items-center space-x-12">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-cyan-600 rounded-lg flex items-center justify-center text-black shadow-[0_0_20px_rgba(0,210,255,0.4)]">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" /></svg>
            </div>
            <span className="text-xl font-orbitron font-black tracking-widest text-white uppercase whitespace-nowrap">NEBULA CTF</span>
          </Link>
          
          <nav className="hidden md:flex space-x-10">
            {navItems.map(l => {
              const isLocked = l.protected && !hasTeamAccess;
              
              if (l.dropdown) {
                return (
                  <div key={l.label} className="relative group flex items-center">
                    <button 
                      onClick={() => !isLocked && navigate(l.path)}
                      className={`text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${
                        location.pathname === l.path 
                          ? 'text-cyan-400' 
                          : (isLocked ? 'text-slate-700 cursor-not-allowed' : 'text-slate-500 hover:text-white')
                      }`}
                    >
                      {l.label}
                      <svg className={`w-2.5 h-2.5 transition-transform ${isLocked ? 'hidden' : 'group-hover:rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeWidth="3"/></svg>
                      {isLocked && <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2V7a5 5 0 00-5-5zM7 7a3 3 0 016 0v2H7V7z"/></svg>}
                    </button>
                    {!isLocked && (
                      <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                        <div className="w-48 glass-panel rounded-xl border border-white/5 py-2 shadow-2xl backdrop-blur-3xl">
                          {l.dropdown.map(d => (
                            <Link 
                              key={d.label} 
                              to={`${l.path}?section=${d.section}`}
                              className="block px-6 py-2.5 text-[9px] font-bold text-slate-400 hover:text-white hover:bg-white/5 uppercase tracking-widest transition-colors"
                            >
                              {d.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link 
                  key={l.label} 
                  to={isLocked ? '#' : l.path} 
                  onClick={(e) => isLocked && e.preventDefault()}
                  className={`text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${
                    location.pathname === l.path 
                      ? 'text-cyan-400' 
                      : (isLocked ? 'text-slate-700 cursor-not-allowed' : 'text-slate-500 hover:text-white')
                  }`}
                >
                  {l.label}
                  {isLocked && <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2V7a5 5 0 00-5-5zM7 7a3 3 0 016 0v2H7V7z"/></svg>}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center space-x-6">
          {!isLoggedIn ? (
            <Link to="/auth" className="bg-cyan-600 px-6 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest text-white hover:bg-cyan-500 transition-all shadow-lg shadow-cyan-900/20">
              Initiate Login
            </Link>
          ) : (
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)} 
                className="flex items-center space-x-4 group"
              >
                <div className="text-right hidden sm:block">
                  <div className="text-[10px] font-bold text-white uppercase group-hover:text-cyan-400 transition-colors">{playerName}</div>
                  <div className="text-[9px] text-cyan-500 font-mono uppercase">{teamName}</div>
                </div>
                <div className="w-10 h-10 rounded-full border border-cyan-500/30 p-0.5 bg-slate-900 group-hover:border-cyan-400 transition-all overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${playerName}`} className="w-full h-full object-cover" alt="avatar" />
                </div>
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-4 w-64 glass-panel rounded-3xl border-white/5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] py-0 z-[200] animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
                   <div className="bg-white/[0.02] p-6 border-b border-white/5">
                      <div className="text-[10px] font-black text-white uppercase tracking-widest mb-1">{playerName}</div>
                      <div className="text-[8px] text-cyan-500 font-mono uppercase font-bold">Pilot Status: Active</div>
                      <div className="mt-4 flex gap-4">
                         <div>
                            <div className="text-[8px] text-slate-500 uppercase font-black">Solved</div>
                            <div className="text-xs font-orbitron font-black text-white">{(currentTeam.anomaliesResolved as string).split(' / ')[0]}</div>
                         </div>
                         <div>
                            <div className="text-[8px] text-slate-500 uppercase font-black">Global Rank</div>
                            <div className="text-xs font-orbitron font-black text-white">#{currentTeam.rank}</div>
                         </div>
                      </div>
                   </div>
                   
                   <div className="py-2">
                     <Link to="/team" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-3 px-6 py-3 text-[9px] font-bold text-slate-400 hover:text-cyan-400 hover:bg-white/5 uppercase tracking-[0.2em] transition-colors">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" strokeWidth="2.5"/></svg>
                        Fleet Management
                     </Link>
                     <Link to="/bridge-control-nexus-09" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-3 px-6 py-3 text-[9px] font-bold text-slate-400 hover:text-cyan-400 hover:bg-white/5 uppercase tracking-[0.2em] transition-colors">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" strokeWidth="2.5"/></svg>
                        Bridge Control
                     </Link>
                   </div>

                   <div className="p-2 border-t border-white/5">
                     <button onClick={handleLogout} className="w-full text-left px-4 py-3 rounded-xl text-[9px] font-black text-red-400 hover:bg-red-500/10 uppercase tracking-[0.2em] transition-all flex items-center gap-3">
                       <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" strokeWidth="2.5"/></svg>
                       Terminate Session
                     </button>
                   </div>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-8 custom-scrollbar relative z-10">
        {children}
      </main>

      <div className="h-10 glass-panel border-t border-white/5 flex items-center overflow-hidden z-[100] relative">
        <div className="flex-shrink-0 bg-cyan-600 h-full px-6 flex items-center text-[10px] font-black text-black uppercase tracking-widest z-10 shadow-xl">
          Live Pulse
        </div>
        <div className="flex-1 relative overflow-hidden h-full flex items-center">
          <div className="absolute whitespace-nowrap flex space-x-12 animate-[scroll_40s_linear_infinite] px-10">
            {MOCK_TEAMS.map(t => (
              <span key={t.id} className="text-[10px] font-mono text-slate-400 uppercase">
                <span className="text-white font-bold">{t.rank}. {t.name}</span>: {t.points} CR — Solved {t.anomaliesResolved}
              </span>
            ))}
            {MISSION_LOGS.map((log, i) => (
              <span key={i} className={`text-[10px] font-mono uppercase ${log.type === 'success' ? 'text-green-400' : 'text-slate-500'}`}>
                [{log.timestamp}] {log.user}: {log.action}
              </span>
            ))}
          </div>
        </div>
        <div className="flex-shrink-0 px-8 text-[9px] font-mono text-slate-500 uppercase flex gap-6 z-10 bg-black/80 backdrop-blur-md h-full items-center">
          <span>Latency: 12ms</span>
          <span>Pilot: {playerName}</span>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};
