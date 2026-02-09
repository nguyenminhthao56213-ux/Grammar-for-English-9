
export interface GrammarTopic {
  id: string;
  title: string;
  unit: number;
  description: string;
  content: string;
  structures: string[];
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface QuizResult {
  score: number;
  total: number;
  timestamp: number;
  topicId: string;
}

export interface HandbookEntry {
  id: string;
  structure: string;
  usage: string;
  example: string;
  category: 'Tenses' | 'Reporting' | 'Passive' | 'Comparison' | 'Phrasal Verbs' | 'Clauses';
}

export interface User {
  id: string;
  name: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  totalXP: number;
  streak: number;
  lastStudyDate: string;
  achievements: string[];
  completedLessons: string[];
  quizHistory: QuizResult[];
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'quiz' | 'practice' | 'lesson';
  difficulty: 'easy' | 'medium' | 'hard';
  xpReward: number;
  questions?: Question[];
  topicId?: string;
  completed: boolean;
  completedAt?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  requirement: {
    type: 'xp' | 'streak' | 'lessons' | 'quizzes' | 'perfect_score';
    value: number;
  };
  unlocked: boolean;
  unlockedAt?: string;
}

export interface QuizQuestion extends Question {
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit?: number;
  category: string;
}

export interface LessonContent {
  topicId: string;
  sections: {
    title: string;
    content: string;
    examples: string[];
  }[];
  practiceQuestions: Question[];
  notes: string;
}
