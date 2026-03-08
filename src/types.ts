export type Subject = 
  | 'Applied Mathematics I' 
  | 'English 2' 
  | 'Global Trends' 
  | 'Inclusiveness' 
  | 'Emerging Technologies' 
  | 'Computer Programming'
  | 'Public Service Ethics and Human Dynamics';

export interface Note {
  id: string;
  userId: string;
  subject: Subject;
  title: string;
  content: string;
  createdAt: any;
  updatedAt: any;
}

export interface Question {
  id: string;
  userId: string;
  subject: Subject;
  question: string;
  answer?: string;
  createdAt: any;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}
