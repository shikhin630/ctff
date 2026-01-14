
import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { MOCK_TEAMS } from '../constants';

const GRAPH_DATA = [
  { time: 'T-24H', T1: 1200, T2: 800, T3: 500, T4: 300, T5: 100 },
  { time: 'T-16H', T1: 4500, T2: 3200, T3: 2800, T4: 2000, T5: 1500 },
  { time: 'T-08H', T1: 8500, T2: 7100, T3: 6000, T4: 5500, T5: 4800 },
  { time: 'NOW', T1: 12450, T2: 10890, T3: 9240, T4: 8150, T5: 7000 },
];

export const Scoreboard: React.FC = () => {
  const userTeamName = localStorage.getItem('nebula_team_name');
  const [selectedTeam, setSelectedTeam] = useState<any>(MOCK_TEAMS[0]);

  useEffect(() => {
    if (userTeamName) {
      const myTeam = MOCK_TEAMS.find(t => t.name === userTeamName);
      if (myTeam) {
        setSelectedTeam(myTeam);
      }
    }
  }, [userTeamName]);

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-32 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-center border-b border-white/5 pb-8 gap-6">
        <div>
          <h1 className="text-5xl font-orbitron font-black text-white uppercase tracking-widest">Fleet Rankings</h1>
          <p className="text-[10px] text-cyan-500 font-mono mt-1 uppercase font-bold tracking-[0.3em]">Real-Time Sector Trajectory</p>
        </div>
        <div className="flex gap-10">
          <div className="text-center">
            <div className="text-2xl font-orbitron font-black text-white">42</div>
            <div className="text-[8px] text-slate-500 uppercase tracking-widest">Active Units</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-orbitron font-black text-cyan-500">1.2K</div>
            <div className="text-[8px] text-slate-500 uppercase tracking-widest">Fragments Secured</div>
          </div>
        </div>
      </div>

      <section className="glass-panel p-10 rounded-[3rem] border border-white/5 bg-slate-900/40 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-30"></div>
        <h2 className="text-[11px] font-black text-slate-500 tracking-[0.5em] uppercase mb-10 flex items-center gap-4">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
          Time/Points Graph (Top 10)
        </h2>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={GRAPH_DATA}>
              <defs>
                <linearGradient id="colorT1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d2ff" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#00d2ff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis dataKey="time" stroke="#ffffff20" fontSize={10} axisLine={false} tickLine={false} tick={{ fill: '#475569' }} />
              <YAxis stroke="#ffffff20" fontSize={10} axisLine={false} tickLine={false} tick={{ fill: '#475569' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(0,0,0,0.9)', 
                  border: '1px solid rgba(0,210,255,0.2)', 
                  borderRadius: '12px',
                  fontSize: '10px',
                  fontFamily: 'JetBrains Mono',
                  backdropFilter: 'blur(20px)'
                }} 
              />
              <Area type="monotone" dataKey="T1" stroke="#00d2ff" strokeWidth={4} fill="url(#colorT1)" animationDuration={2000} />
              <Area type="monotone" dataKey="T2" stroke="#9d50bb" strokeWidth={2} fillOpacity={0} animationDuration={2500} />
              <Area type="monotone" dataKey="T3" stroke="#ec4899" strokeWidth={2} fillOpacity={0} animationDuration={3000} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-4">
           <div className="flex justify-between items-center px-4">
             <h3 className="text-[10px] font-black text-cyan-500 tracking-widest uppercase">One Page // Sector Leaders</h3>
             <span className="text-[9px] text-slate-600 font-mono">Sync: Awaiting pulse...</span>
           </div>
           
           <div className="space-y-3">
             {MOCK_TEAMS.map((team, idx) => (
               <div 
                 key={team.id} 
                 onClick={() => setSelectedTeam(team)}
                 className={`glass-panel p-6 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group overflow-hidden relative ${
                   selectedTeam?.id === team.id ? 'border-cyan-500/50 bg-cyan-950/20 scale-[1.01] shadow-xl' : 'border-white/5 hover:border-white/20 hover:bg-white/5'
                 }`}
               >
                 <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                 <div className="flex items-center gap-8">
                   <div className="text-3xl font-orbitron font-black text-slate-800 w-10 text-center italic group-hover:text-cyan-400/20 transition-colors">
                     {idx + 1}
                   </div>
                   <div>
                     <div className="text-lg font-orbitron font-black text-white uppercase tracking-widest">{team.name} {team.name === userTeamName && <span className="ml-2 px-2 py-0.5 bg-cyan-500/20 text-cyan-400 text-[8px] rounded-full border border-cyan-500/30 font-mono">YOU</span>}</div>
                     <div className="text-[9px] text-slate-500 font-mono uppercase font-bold tracking-widest">
                       Commander: <span className="text-cyan-600">{team.commander}</span>
                     </div>
                   </div>
                 </div>
                 <div className="flex gap-12 items-center">
                    <div className="text-center hidden sm:block">
                       <div className="text-[10px] font-black text-white">{team.anomaliesResolved}</div>
                       <div className="text-[7px] text-slate-600 uppercase font-bold">Solved</div>
                    </div>
                    <div className="text-right">
                       <div className="text-2xl font-orbitron font-black text-cyan-400 tracking-tighter">{team.points}</div>
                       <div className="text-[8px] text-slate-600 uppercase font-black tracking-widest">Credits</div>
                    </div>
                 </div>
               </div>
             ))}
           </div>
        </div>

        <div className="lg:col-span-4 h-full">
           <div className="sticky top-24 space-y-6">
             <div className="glass-panel p-10 rounded-[3rem] border border-cyan-500/20 bg-cyan-950/10 shadow-[0_0_80px_rgba(0,210,255,0.05)] overflow-hidden">
               {selectedTeam ? (
                 <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-500">
                    <div className="text-center space-y-6">
                       <div className="w-24 h-24 bg-cyan-600/10 rounded-3xl border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto shadow-inner relative overflow-hidden group">
                         <div className="absolute inset-0 bg-cyan-500/5 animate-pulse"></div>
                         <svg className="w-12 h-12 relative z-10" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" /></svg>
                       </div>
                       <div>
                         <h4 className="text-3xl font-orbitron font-black text-white uppercase">{selectedTeam.name}</h4>
                         <span className="text-[11px] text-cyan-500 font-mono uppercase tracking-[0.3em] font-bold">UID: {selectedTeam.id}</span>
                       </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                       <div className="glass-panel p-5 rounded-2xl border-white/5 text-center">
                          <div className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">Solved</div>
                          <div className="text-white font-black text-xl font-orbitron">{selectedTeam.anomaliesResolved}</div>
                       </div>
                       <div className="glass-panel p-5 rounded-2xl border-white/5 text-center">
                          <div className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">Rank</div>
                          <div className="text-white font-black text-xl font-orbitron">#{selectedTeam.rank}</div>
                       </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                        <span>Neural integrity</span>
                        <span className="text-cyan-400">{selectedTeam.solvedPercentage}%</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
                        <div className="h-full bg-cyan-500 rounded-full shadow-[0_0_10px_rgba(0,210,255,0.5)] transition-all duration-1000" style={{ width: `${selectedTeam.solvedPercentage}%` }}></div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/5">
                      <button className="w-full py-4 bg-white/5 hover:bg-white/10 text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all border border-white/5">
                        Audit Solves Log
                      </button>
                    </div>
                 </div>
               ) : (
                 <div className="text-center py-20 opacity-30 flex flex-col items-center gap-4">
                   <svg className="w-12 h-12 text-slate-500 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeWidth="1"/></svg>
                   <span className="italic text-slate-400 text-xs uppercase tracking-widest">Awaiting Command Link...</span>
                 </div>
               )}
             </div>

             <div className="glass-panel p-6 rounded-2xl border border-white/5 bg-slate-900/20">
                <div className="flex items-center gap-4">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                   <div className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Next Sector Unlock: T-12:44:09</div>
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};
