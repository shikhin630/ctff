
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_TEAMS } from '../constants';

export const Team: React.FC = () => {
  const [isJoinMode, setIsJoinMode] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [adminName, setAdminName] = useState(localStorage.getItem('nebula_pilot_name') || '');
  const [members, setMembers] = useState('Pilot_Delta, Navigator_Omega');
  const [joinCode, setJoinCode] = useState('');
  const [isWarping, setIsWarping] = useState(false);
  const [hasTeam, setHasTeam] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const storedTeam = localStorage.getItem('nebula_team_name');
    if (storedTeam && storedTeam !== 'Unaligned Voyager') {
      setHasTeam(true);
      setTeamName(storedTeam);
    }
  }, []);

  const handleAction = () => {
    if (teamName.length < 3) return;
    setIsWarping(true);
    localStorage.setItem('nebula_team_name', teamName);
    setTimeout(() => {
      setIsWarping(false);
      setHasTeam(true);
    }, 1500);
  };

  const handleLeave = () => {
    localStorage.removeItem('nebula_team_name');
    setHasTeam(false);
    setTeamName('');
  };

  if (isWarping) {
    return (
      <div className="fixed inset-0 z-[1000] bg-black flex flex-col items-center justify-center overflow-hidden">
        <div className="relative space-y-8 text-center animate-pulse">
           <div className="w-16 h-16 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
           <h2 className="text-sm font-bold text-white tracking-[0.8em] uppercase">Synchronizing Fleet</h2>
        </div>
      </div>
    );
  }

  // Dashboard View (Professional Fleet Management)
  if (hasTeam) {
    const currentTeam = MOCK_TEAMS.find(t => t.name === teamName) || {
      points: 1200,
      rank: 42,
      anomaliesResolved: "8 / 45",
      commander: adminName
    };

    return (
      <div className="max-w-6xl mx-auto py-10 space-y-10 animate-in fade-in duration-700">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8">
           <div>
             <h1 className="text-4xl font-orbitron font-black text-white uppercase tracking-tight">Fleet Command</h1>
             <p className="text-slate-500 font-medium mt-1">Operational status of {teamName}</p>
           </div>
           <button onClick={handleLeave} className="px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-red-400 hover:bg-red-500/10 border border-red-500/20 transition-all">
             Decommission Fleet
           </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stats Section */}
          <div className="lg:col-span-2 space-y-8">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: "Fleet Score", val: currentTeam.points, color: "text-white" },
                  { label: "Global Rank", val: `#${currentTeam.rank}`, color: "text-cyan-400" },
                  { label: "Objectives", val: currentTeam.anomaliesResolved, color: "text-white" }
                ].map((s, i) => (
                  <div key={i} className="glass-panel p-8 rounded-[2rem] border border-white/5">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">{s.label}</div>
                    <div className={`text-3xl font-orbitron font-black ${s.color}`}>{s.val}</div>
                  </div>
                ))}
             </div>

             <div className="glass-panel p-10 rounded-[2.5rem] border border-white/5 space-y-6">
                <h3 className="text-lg font-bold text-white">Active Manifest</h3>
                <div className="space-y-4">
                  {members.split(', ').map((m, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-cyan-600/20 flex items-center justify-center text-cyan-400 font-bold text-xs">
                          {m[0]}
                        </div>
                        <span className="text-sm font-medium text-slate-300">{m}</span>
                      </div>
                      <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">{i === 0 ? 'Commander' : 'Unit Pilot'}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between p-4 rounded-2xl border border-dashed border-white/10 opacity-50">
                    <span className="text-xs text-slate-500 italic">Waiting for more pilots to join...</span>
                    <button className="text-cyan-500 text-[10px] font-bold uppercase hover:text-white transition-colors">Invite</button>
                  </div>
                </div>
             </div>
          </div>

          {/* Settings/Side Section */}
          <div className="space-y-8">
             <div className="glass-panel p-8 rounded-[2.5rem] border border-white/5 space-y-6">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Fleet Settings</h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-black/30 border border-white/5">
                    <div className="text-[9px] font-bold text-slate-600 uppercase mb-2">Fleet Code</div>
                    <div className="text-lg font-mono text-cyan-400 font-black tracking-widest">NEBULA-99-ALPHA</div>
                  </div>
                  <button className="w-full py-4 glass-panel text-white hover:bg-white/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all">
                    Reset Access Keys
                  </button>
                </div>
             </div>

             <div className="glass-panel p-8 rounded-[2.5rem] border border-white/5 space-y-4">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Deployment Log</h3>
                <div className="space-y-3 font-mono text-[9px] text-slate-500">
                  <div className="flex gap-3">
                    <span className="text-cyan-600">[14:00]</span>
                    <span>Fleet commissioned by {adminName}</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-cyan-600">[14:12]</span>
                    <span>Sub-sector 9 scanning complete</span>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    );
  }

  // Enrollment View
  return (
    <div className="max-w-xl mx-auto py-20 flex flex-col items-center justify-center min-h-[70vh] animate-in fade-in slide-in-from-bottom-10 duration-1000">
      <div className="text-center mb-12 space-y-4">
        <h1 className="text-5xl font-orbitron font-black text-white tracking-tight uppercase">Fleet Assembly</h1>
        <p className="text-slate-500 font-medium">Join an existing unit or commission a new strike team.</p>
        
        <div className="flex bg-white/5 p-1 rounded-full border border-white/10 max-w-xs mx-auto mt-8">
          <button onClick={() => setIsJoinMode(false)} className={`flex-1 px-8 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${!isJoinMode ? 'bg-white text-black' : 'text-slate-500'}`}>Commission</button>
          <button onClick={() => setIsJoinMode(true)} className={`flex-1 px-8 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${isJoinMode ? 'bg-white text-black' : 'text-slate-500'}`}>Join</button>
        </div>
      </div>

      <div className="w-full glass-panel p-12 rounded-[3rem] border border-white/10 shadow-2xl">
        {!isJoinMode ? (
          <div className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest ml-1">Fleet Name</label>
              <input type="text" value={teamName} onChange={e => setTeamName(e.target.value)} className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-cyan-500 outline-none transition-all placeholder:text-slate-800" placeholder="e.g. Void_Runners" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest ml-1">Commander ID</label>
              <input type="text" value={adminName} onChange={e => setAdminName(e.target.value)} className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-cyan-500 outline-none transition-all placeholder:text-slate-800" placeholder="Admin Name" />
            </div>
            <button onClick={handleAction} className="w-full py-5 bg-white text-black rounded-2xl font-bold uppercase tracking-widest apple-button shadow-xl shadow-cyan-900/10">
              Commission Fleet
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest ml-1">Access Token</label>
              <input type="text" value={joinCode} onChange={e => setJoinCode(e.target.value)} className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white font-mono tracking-widest focus:border-cyan-500 outline-none transition-all placeholder:text-slate-800 uppercase" placeholder="XXXX-XXXX-XXXX" />
            </div>
            <button onClick={handleAction} className="w-full py-5 bg-white text-black rounded-2xl font-bold uppercase tracking-widest apple-button shadow-xl shadow-cyan-900/10">
              Dock with Unit
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
