// types/index.ts
export interface Message {
  id: number;
  role: 'user' | 'agent';
  content: string;
  timestamp: string;
}