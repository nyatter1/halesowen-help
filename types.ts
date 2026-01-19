
export enum AppSection {
  HOME = 'home',
  STUDY = 'study',
  WELLBEING = 'wellbeing',
  AI_CHAT = 'ai_chat'
}

export interface Flashcard {
  question: string;
  answer: string;
}

export interface StudyPlan {
  subject: string;
  tasks: {
    time: string;
    description: string;
  }[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  feedback?: 'positive' | 'negative';
}
