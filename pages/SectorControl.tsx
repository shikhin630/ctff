
import React, { useState } from 'react';
import { MOCK_CHALLENGES, MOCK_TEAMS, MISSION_LOGS } from '../constants';

export const SectorControl: React.FC = () => {
  const [activeTab, setActiveTab] = useState('challenges');

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in duration-1000 pb-20">
      <div className="flex flex-col md:flex-row items-center justify-between border-b border-white/5 pb-8 gap-6">
        <div>
          <h1 className="text-4xl font-orbitron font-black text-white uppercase tracking-widest">Bridge Control</h1>
          <p className="text-[10px] text-cyan-500 font-mono mt-1 uppercase font-bold tracking-[0.2em]">Restricted Sector-Nexus Authorization</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
          {['challenges', 'teams', 'logs', 'system'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                activeTab === tab ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/40' : 'text-slate-500 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'challenges' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-panel p-8 rounded-[2rem] border border-cyan-500/20 space-y-6">
              <h2 className="text-xs font-black text-white uppercase tracking-widest border-b border-white/5 pb-4">New Objective</h2>
              <div className="space-y-4">
                <input placeholder="Title" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-cyan-500" />
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-cyan-500">
                  <option>Web Security</option>
                  <option>OSINT</option>
                  <option>Cryptography</option>
                </select>
                <input placeholder="Points" type="number" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-cyan-500" />
                <button className="w-full py-3 bg-cyan-600 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest">Deploy Challenge</button>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="glass-panel rounded-[2rem] border border-white/5 overflow-hidden">
               <table className="w-full text-left">
                  <thead className="bg-white/5 border-b border-white/10 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    <tr>
                      <th className="px-8 py-5">Title</th>
                      <th className="px-8 py-5">Category</th>
                      <th className="px-8 py-5">Points</th>
                      <th className="px-8 py-5">Status</th>
                      <th className="px-8 py-5">Controls</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-[11px] font-mono text-slate-300">
                    {MOCK_CHALLENGES.map(c => (
                      <tr key={c.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-8 py-5 font-bold text-white">{c.title}</td>
                        <td className="px-8 py-5">{c.category}</td>
                        <td className="px-8 py-5 text-cyan-400">{c.points}</td>
                        <td className="px-8 py-5">
                          <span className={`px-2 py-1 rounded text-[9px] uppercase font-black ${c.locked ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'}`}>
                            {c.locked ? 'Locked' : 'Active'}
                          </span>
                        </td>
                        <td className="px-8 py-5 flex gap-2">
                           <button className="p-2 bg-white/5 rounded-lg hover:text-cyan-400"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" strokeWidth="2"/></svg></button>
                           <button className="p-2 bg-white/5 rounded-lg hover:text-red-400"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeWidth="2"/></svg></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'teams' && (
        <div className="space-y-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {MOCK_TEAMS.map(team => (
                <div key={team.id} className="glass-panel p-8 rounded-[2rem] border border-white/5 space-y-4">
                   <div className="flex justify-between items-center">
                     <h3 className="text-xl font-orbitron font-bold text-white uppercase">{team.name}</h3>
                     <span className="text-[10px] font-mono text-cyan-500">#{team.rank}</span>
                   </div>
                   <div className="text-[10px] text-slate-500 uppercase tracking-widest border-b border-white/5 pb-2">Commander: {team.commander}</div>
                   <div className="flex justify-between text-[11px] font-mono">
                      <span>Solved: {team.anomaliesResolved}</span>
                      <span className="text-cyan-400">{team.points} pts</span>
                   </div>
                   <div className="flex gap-2">
                     <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white rounded-xl text-[10px] font-bold uppercase transition-all">Audit</button>
                     <button className="flex-1 py-3 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white rounded-xl text-[10px] font-bold uppercase transition-all">DQ</button>
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}

      {activeTab === 'logs' && (
        <div className="glass-panel rounded-[2rem] border border-white/5 overflow-hidden">
           <div className="bg-white/5 p-6 border-b border-white/10 flex justify-between items-center">
              <h3 className="text-xs font-black text-white uppercase tracking-widest">Global Telemetry Logs</h3>
              <button className="text-[10px] font-mono text-cyan-500 uppercase">Clear Buffer</button>
           </div>
           <div className="p-8 space-y-4 max-h-[600px] overflow-y-auto font-mono text-[11px] custom-scrollbar bg-black/40">
              {MISSION_LOGS.map((log, i) => (
                <div key={i} className={`flex gap-6 border-l-2 p-3 ${
                  log.type === 'alert' ? 'border-red-500 bg-red-500/5' : 
                  log.type === 'success' ? 'border-green-500 bg-green-500/5' : 'border-cyan-500 bg-cyan-500/5'
                }`}>
                   <span className="text-slate-500">[{log.timestamp}]</span>
                   <span className="text-cyan-400 font-bold uppercase w-20">{log.user}</span>
                   <span className="text-white">{log.action}</span>
                </div>
              ))}
           </div>
        </div>
      )}

      {activeTab === 'system' && (
        <div className="max-w-3xl mx-auto space-y-8">
           <div className="glass-panel p-10 rounded-[3rem] border border-white/10 space-y-10">
              <h2 className="text-2xl font-orbitron font-black text-white uppercase text-center">Protocol Overrides</h2>
              <div className="space-y-8">
                 <div className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5">
                   <div>
                     <div className="text-sm font-bold text-white">Maintenance Mode</div>
                     <div className="text-[10px] text-slate-500 uppercase">Disable user logins across all sectors</div>
                   </div>
                   <button className="w-12 h-6 bg-slate-800 rounded-full relative transition-all"><span className="absolute left-1 top-1 w-4 h-4 bg-slate-600 rounded-full"></span></button>
                 </div>
                 <div className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5">
                   <div>
                     <div className="text-sm font-bold text-white">Intel Visibility</div>
                     <div className="text-[10px] text-slate-500 uppercase">Make About page public without auth</div>
                   </div>
                   <button className="w-12 h-6 bg-cyan-600 rounded-full relative transition-all"><span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></span></button>
                 </div>
                 <button className="w-full py-5 bg-red-600/10 border border-red-600/30 text-red-500 hover:bg-red-600 hover:text-white rounded-2xl font-bold uppercase tracking-widest transition-all">Emergency Platform Shutdown</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
