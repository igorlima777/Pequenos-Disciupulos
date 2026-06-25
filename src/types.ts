export interface ParentProfile {
  name: string;
  email: string;
  createdAt: string; // ISO string
  subscriptionStatus: 'active' | 'free_trial' | 'expired';
  trialEndsAt: string; // ISO string
  shareCode: string;
  cameraPermission?: boolean;
  microphonePermission?: boolean;
  permissionsAsked?: boolean;
  photoUrl?: string;
  whatsapp?: string;
}

export interface ChildProfile {
  id: string;
  name: string;
  age: number; // 0 to 10
  avatar: string; // E.g. "👦", "👧", "🦁", "🕊️", "🐑", "⭐"
  points: number;
  level: number;
  completedChallenges: string[]; // List of challengeIds
  unlockedMedals: string[]; // List of medalIds
  completedStories: string[]; // List of storyIds
  completedBibleChapters: string[]; // List of bibleChapterIds
  completedJourneyNodes: string[]; // List of journeyNodeIds
  gender?: 'M' | 'F';
  relationship?: string;
  isDeleted?: boolean;
  deletedAt?: string; // ISO string
}

export type AgeGroup = '0-3' | '4-6' | '7-10' | '10-15';

export interface Story {
  id: string;
  title: string;
  ageGroup: AgeGroup;
  summary: string;
  audioUrl: string;
  content: string;
  illustration: string; // keyword/descriptor for display or custom styling
}

export interface Devotional {
  id: string;
  title: string;
  audioUrl: string;
  duration: string;
  practicalApplication: string;
  text: string;
  isToday: boolean;
}

export type PrayerCategory = 'manha' | 'refeicoes' | 'escola' | 'gratidao' | 'medo' | 'dormir';

export interface Prayer {
  id: string;
  category: PrayerCategory;
  title: string;
  text: string;
  audioUrl: string;
  bgSound?: string; // e.g., "Sons da Natureza", "Harpa Suave"
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  points: number;
  category: 'ajudar' | 'compartilhar' | 'perdoar' | 'agradecer';
  icon: string;
}

export interface Medal {
  id: string;
  title: string;
  description: string;
  icon: string; // Award name or emoji
  color: string; // hex or Tailwind color class
}

export interface QuizQuestion {
  id: string;
  ageGroup: AgeGroup;
  difficulty?: 'facil' | 'medio' | 'dificil';
  category?: 'jesus' | 'criador' | 'valores';
  question: string;
  options: string[];
  correctIndex: number;
  illustration?: string; // emoji or design keyword
  explanation?: string;
}

export interface DiaryEntry {
  id: string;
  childId: string;
  date: string; // DD/MM/YYYY
  q1: string; // Pelo que agradeceu hoje?
  q2: string; // O que aprendeu?
  q3: string; // O que fez de bom?
  audioNoteUrl?: string; // Simulated audio recording
}

export interface Character {
  id: string;
  name: string;
  role: string;
  funFact: string;
  shortStory: string;
  offlineActivity: string;
  illustration: string; // Avatar emoji or simple image
}

export interface BibleChapter {
  id: string;
  chapterNum: number;
  title: string;
  content: string;
  ethicalLesson: string;
}

export interface Letter {
  id: string;
  childId: string;
  date: string; // DD/MM/YYYY ou ISO
  type: 'audio' | 'text';
  content: string;
  audioUrl?: string;
  isListenedByParent: boolean;
  reply?: string;
  replyReceivedAt?: string;
}

export interface JourneyNode {
  id: string;
  title: string;
  description: string;
  ethicalLesson: string;
  order: number;
  ageRecommendation: string;
}
