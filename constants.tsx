
import React from 'react';
import { Category, Challenge, Team, MissionLog } from './types';

export const MOCK_CHALLENGES: Challenge[] = [
  { id: '1', title: 'Orbital Gate', category: Category.WEB, points: 100, difficulty: 2, description: 'Intercept the satellite communication protocol and bypass the authorization checks.', solved: true },
  { id: '2', title: 'Quantum Lock', category: Category.CRYPTO, points: 250, difficulty: 3, description: 'The transmission is encrypted with a rudimentary quantum key. Analyze the spectrum.', solved: false },
  { id: '3', title: 'Core Meltdown', category: Category.PWN, points: 500, difficulty: 4, description: 'A buffer overflow vulnerability has been detected in the ship\'s life support controller.', solved: false },
  { id: '4', title: 'Digital Dust', category: Category.FORENSIC, points: 150, difficulty: 2, description: 'Analyze the memory dump from the crashed probe. Look for hidden fragment hashes.', solved: false },
  { id: '5', title: 'Void Signal', category: Category.OSINT, points: 50, difficulty: 1, description: 'Track down the physical location of the rogue broadcast station using signal trilateration.', solved: false },
  { id: '6', title: 'Black Hole', category: Category.REVERSE, points: 1000, difficulty: 5, description: '[REDACTED] Data stream access denied. Clearance level 5 required.', solved: false, locked: true },
  { id: '7', title: 'Supernova Burst', category: Category.PWN, points: 750, difficulty: 4, description: 'Exploit the heap overflow in the hyperdrive synchronization engine.', solved: false, locked: true },
];

export const MOCK_TEAMS: Team[] = [
  { id: 't1', name: 'Nebula Striders', commander: 'VoidWalker_X', points: 12450, rank: 1, anomaliesResolved: "42 / 45", solvedPercentage: 93 },
  { id: 't2', name: 'Binary Bandits', commander: 'MarsColony', points: 10890, rank: 2, anomaliesResolved: "38 / 45", solvedPercentage: 84 },
  { id: 't3', name: 'Void Walkers', commander: 'LunarBase', points: 9240, rank: 3, anomaliesResolved: "32 / 45", solvedPercentage: 71 },
  { id: 't4', name: 'Kernel Panic', commander: 'RootKitter', points: 8150, rank: 4, anomaliesResolved: "28 / 45", solvedPercentage: 62 },
];

export const MISSION_LOGS: MissionLog[] = [
  { timestamp: '14:02:11', user: 'System', action: 'Encryption handshake successful', type: 'info' },
  { timestamp: '14:05:44', user: 'Auth', action: 'Unauthorized breach detected in Sub-level 9', type: 'alert' },
  { timestamp: '14:12:00', user: 'Nav', action: 'Coordinates locked to 40°41\'21.3"N', type: 'info' },
  { timestamp: '14:15:30', user: 'Delta', action: 'Solved Nebula_One', type: 'success' },
];

export const CATEGORY_ICONS: Record<Category, React.ReactNode> = {
  [Category.OSINT]: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>,
  [Category.WEB]: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9" /></svg>,
  [Category.FORENSIC]: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 013 11.5a10.003 10.003 0 0110.154-10.04" /></svg>,
  [Category.CRYPTO]: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>,
  [Category.PWN]: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
  [Category.REVERSE]: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
  [Category.MISC]: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
};
