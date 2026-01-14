
export enum Category {
  OSINT = 'OSINT',
  WEB = 'Web Security',
  FORENSIC = 'Digital Forensics',
  CRYPTO = 'Cryptography',
  PWN = 'Binary Exploitation',
  REVERSE = 'Reverse Engineering',
  MISC = 'Miscellaneous'
}

export interface Challenge {
  id: string;
  title: string;
  category: Category;
  points: number;
  description: string;
  solved: boolean;
  difficulty: number;
  credits?: number;
  locked?: boolean;
}

export interface Team {
  id: string;
  name: string;
  commander: string;
  points: number;
  rank: number;
  anomaliesResolved: string;
  solvedPercentage: number;
}

export interface MissionLog {
  timestamp: string;
  user: string;
  action: string;
  type: 'info' | 'success' | 'alert';
}
