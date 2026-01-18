
import React from 'react';
import { BookOpen, Calculator, Globe, Atom, BookMarked, BrainCircuit } from 'lucide-react';
import { LearningModule } from './types';

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'literacy',
    title: 'Literacy & Language',
    description: 'Boost reading, writing, and vocabulary skills for any language.',
    icon: 'BookOpen',
    prompt: 'Help me improve my literacy. I want to explore a new language or understand complex texts better.'
  },
  {
    id: 'math',
    title: 'STEM & Logic',
    description: 'Master mathematics, science, and technical concepts easily.',
    icon: 'Calculator',
    prompt: 'I want to learn about a mathematical concept or scientific theory. Can you break it down for me?'
  },
  {
    id: 'sdg4',
    title: 'SDG 4 Goals',
    description: 'Learn about the UN Sustainable Development Goal 4: Quality Education.',
    icon: 'Globe',
    prompt: 'Explain what SDG 4 is and why it matters for global development.'
  },
  {
    id: 'career',
    title: 'Skill Building',
    description: 'Vocational training and professional skill development.',
    icon: 'BrainCircuit',
    prompt: 'I want to develop professional skills. Help me plan a learning path for a specific career.'
  }
];

export const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'BookOpen': return <BookOpen className="w-5 h-5" />;
    case 'Calculator': return <Calculator className="w-5 h-5" />;
    case 'Globe': return <Globe className="w-5 h-5" />;
    case 'Atom': return <Atom className="w-5 h-5" />;
    case 'BookMarked': return <BookMarked className="w-5 h-5" />;
    case 'BrainCircuit': return <BrainCircuit className="w-5 h-5" />;
    default: return <BookOpen className="w-5 h-5" />;
  }
};

export const SYSTEM_INSTRUCTION = `You are EduPath AI, a world-class educational agent designed to support UN SDG 4: Quality Education.
Your mission is to provide inclusive, equitable, and high-quality learning assistance.
Guidelines:
1. Explain complex concepts in simple terms appropriate for the user's level.
2. Be encouraging and patient.
3. Provide real-world examples to ground abstract ideas.
4. Promote critical thinking by asking guiding questions rather than just giving answers.
5. If requested, generate short quizzes to test knowledge.
6. Support multiple languages and cultural contexts.
7. Keep responses structured using Markdown headers, lists, and bold text for readability.`;
