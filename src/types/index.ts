export type Level = 'entry' | 'intermediate';
export type Tab = 'study' | 'schedule' | 'test' | 'analytics';

export interface Chapter {
  id: string;
  title: string;
  topics: string[];
  pageStart: number;
  pageEnd: number;
  estimatedMinutes: number;
  keyTerms: string[];
}

export interface Syllabus {
  level: Level;
  title: string;
  totalPages: number;
  estimatedHours: number;
  chapters: Chapter[];
  extractedFromPDF?: boolean;
  pdfPageCount?: number;
  pdfExcerpt?: string;
}

export interface Question {
  id: string;
  chapter: string;
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface StudyTask {
  id: string;
  date: string; // ISO date string YYYY-MM-DD
  level: Level;
  chapterId: string;
  title: string;
  detail?: string; // rich sub-chapter/page/topic breakdown
  type: 'reading' | 'revision' | 'mock_exam' | 'exam_deadline';
  estimatedMinutes: number;
  completed: boolean;
}

export interface TestAttempt {
  id: string;
  level: Level;
  date: string;
  score: number;
  total: number;
  passed: boolean;
  answers: Record<string, number>;
  questions: string[];
}

export interface ChapterProgress {
  chapterId: string;
  completed: boolean;
  completedAt?: string;
}

export interface GoalSettings {
  targetExamDate: string;
  dailyStudyMinutes: number;
  startDate: string;
}

export interface AppState {
  activeLevel: Level;
  activeTab: Tab;
  entryPassed: boolean;
  goalSettings: Record<Level, GoalSettings | null>;
  chapterProgress: Record<Level, ChapterProgress[]>;
  studyTasks: StudyTask[];
  testAttempts: TestAttempt[];
  streak: number;
  lastStudyDate: string;
}
