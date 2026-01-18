
export enum MessageRole {
  USER = 'user',
  MODEL = 'model',
  SYSTEM = 'system'
}

export interface ChatMessage {
  role: MessageRole;
  content: string;
  timestamp: number;
  isAudio?: boolean;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  icon: string;
  prompt: string;
}

export interface AppState {
  isSidebarOpen: boolean;
  messages: ChatMessage[];
  isGenerating: boolean;
  currentModule: LearningModule | null;
  quiz: QuizQuestion[] | null;
}
