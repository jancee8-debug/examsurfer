export type TopicId = string;
export type Level = TopicId; // backward compat alias
export type Tab = 'study' | 'schedule' | 'test' | 'analytics';
export type AppView = 'overview' | 'topic' | 'master-calendar';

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
  level: TopicId;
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

export interface Topic {
  id: TopicId;
  name: string;
  color: string; // 'sky' | 'violet' | 'emerald' | 'rose' | 'amber' | 'indigo' | 'orange'
  isBuiltIn: boolean;
  createdAt: string;
  syllabus: Syllabus;
  questions: Question[];
}

export interface StudyTask {
  id: string;
  date: string; // YYYY-MM-DD
  level: TopicId;
  chapterId: string;
  title: string;
  detail?: string;
  type: 'reading' | 'revision' | 'mock_exam' | 'exam_deadline';
  estimatedMinutes: number;
  completed: boolean;
}

export interface TestAttempt {
  id: string;
  level: TopicId;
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

export interface ChapterNote {
  chapterId: string;
  topicId: TopicId;
  content: string;
  updatedAt: string;
}

export interface GoalSettings {
  targetExamDate: string;
  dailyStudyMinutes: number;
  startDate: string;
}

export interface AppState {
  view: AppView;
  activeLevel: TopicId;
  activeTab: Tab;
  entryPassed: boolean; // legacy field
  topics: Topic[];
  goalSettings: Record<TopicId, GoalSettings | null>;
  chapterProgress: Record<TopicId, ChapterProgress[]>;
  chapterNotes: ChapterNote[];
  studyTasks: StudyTask[];
  testAttempts: TestAttempt[];
  streak: number;
  lastStudyDate: string;
  streakHistory: string[]; // YYYY-MM-DD dates of study activity
  pomodoroMinutes: number;
}
