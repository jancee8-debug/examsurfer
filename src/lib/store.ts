'use client';

import entrySyllabusData from '@/data/entry_syllabus.json';
import intermediateSyllabusData from '@/data/intermediate_syllabus.json';
import entryQuestionsData from '@/data/entry_questions.json';
import intermediateQuestionsData from '@/data/intermediate_questions.json';
import { AppState, TopicId, GoalSettings, StudyTask, Syllabus, Question, Topic, ChapterNote } from '@/types';
import { formatDate, addDays, getDaysBetween } from './utils';

const STORAGE_KEY = 'examSurfer_v2';
const LEGACY_KEY  = 'fsb_app_state';

export const BUILT_IN_TOPICS: Topic[] = [
  {
    id: 'entry',
    name: 'FKE Entry Level',
    color: 'sky',
    isBuiltIn: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    syllabus: entrySyllabusData as unknown as Syllabus,
    questions: entryQuestionsData as unknown as Question[],
  },
  {
    id: 'intermediate',
    name: 'FKE Intermediate',
    color: 'violet',
    isBuiltIn: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    syllabus: intermediateSyllabusData as unknown as Syllabus,
    questions: intermediateQuestionsData as unknown as Question[],
  },
];

export const defaultState: AppState = {
  view: 'overview',
  activeLevel: 'entry',
  activeTab: 'study',
  entryPassed: false,
  topics: BUILT_IN_TOPICS,
  goalSettings: {},
  chapterProgress: {},
  chapterNotes: [],
  studyTasks: [],
  testAttempts: [],
  streak: 0,
  lastStudyDate: '',
  streakHistory: [],
  pomodoroMinutes: 25,
};

export function loadState(): AppState {
  if (typeof window === 'undefined') return defaultState;
  try {
    // Try new key
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<AppState>;
      const customTopics = (parsed.topics || []).filter((t: Topic) => !t.isBuiltIn);
      return {
        ...defaultState,
        ...parsed,
        // Always hydrate built-in topics from latest JSON (keeps questions/syllabus fresh)
        topics: [...BUILT_IN_TOPICS, ...customTopics],
      };
    }

    // Migrate legacy key
    const old = localStorage.getItem(LEGACY_KEY);
    if (old) {
      const legacy = JSON.parse(old);
      return {
        ...defaultState,
        activeLevel: legacy.activeLevel || 'entry',
        goalSettings: legacy.goalSettings || {},
        chapterProgress: legacy.chapterProgress || {},
        studyTasks: (legacy.studyTasks || []),
        testAttempts: (legacy.testAttempts || []),
        streak: legacy.streak || 0,
        lastStudyDate: legacy.lastStudyDate || '',
      };
    }
  } catch {
    // ignore
  }
  return defaultState;
}

export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    // Don't persist built-in topic question/syllabus data — they're bundled anyway
    const toSave: AppState = {
      ...state,
      topics: state.topics.map(t =>
        t.isBuiltIn
          ? { id: t.id, name: t.name, color: t.color, isBuiltIn: true, createdAt: t.createdAt, syllabus: {} as Syllabus, questions: [] }
          : t
      ),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // ignore quota errors
  }
}

export interface RichChapter {
  id: string;
  title: string;
  estimatedMinutes: number;
  topics: string[];
  pageStart: number;
  pageEnd: number;
}

export function generateStudyTasks(
  level: TopicId,
  goal: GoalSettings,
  chapters: RichChapter[]
): StudyTask[] {
  const start = new Date(goal.startDate + 'T00:00:00');
  const end   = new Date(goal.targetExamDate + 'T00:00:00');
  const totalDays = getDaysBetween(start, end);
  if (totalDays <= 0 || chapters.length === 0) return [];

  const readingDays  = Math.max(1, Math.floor(totalDays * 0.7));
  const revisionDays = Math.max(1, Math.floor(totalDays * 0.2));
  const mockDays     = Math.max(0, totalDays - readingDays - revisionDays);

  const tasks: StudyTask[] = [];
  let dayIdx = 0;
  let currentDay = 0;
  let minutesUsedToday = 0;
  const minutesPerDay = goal.dailyStudyMinutes;

  for (const chapter of chapters) {
    const totalTopics = chapter.topics.length;
    const totalPages  = Math.max(1, chapter.pageEnd - chapter.pageStart + 1);
    let remaining  = chapter.estimatedMinutes;
    let segmentIdx = 0;

    while (remaining > 0 && currentDay < readingDays) {
      const canDo = Math.min(remaining, minutesPerDay - minutesUsedToday);
      if (canDo <= 0) { currentDay++; minutesUsedToday = 0; continue; }

      const fraction = canDo / chapter.estimatedMinutes;
      const topicsForSeg = Math.max(1, Math.round(totalTopics * fraction));
      const pagesForSeg  = Math.max(1, Math.round(totalPages * fraction));
      const topicOffset  = Math.min(segmentIdx * topicsForSeg, Math.max(0, totalTopics - 1));
      const pageOffset   = Math.round((remaining / chapter.estimatedMinutes) * totalPages);
      const segStart     = Math.max(chapter.pageStart, chapter.pageEnd - pageOffset + 1);
      const segEnd       = Math.min(chapter.pageEnd, segStart + pagesForSeg - 1);
      const topicSlice   = chapter.topics.slice(topicOffset, topicOffset + topicsForSeg);

      const detail = topicSlice.length
        ? `Pages ${segStart}–${segEnd} · Topics: ${topicSlice.join(', ')}`
        : `Pages ${segStart}–${segEnd}`;

      tasks.push({
        id: `${level}-reading-${chapter.id}-${dayIdx++}`,
        date: formatDate(addDays(start, currentDay)),
        level,
        chapterId: chapter.id,
        title: `Read: ${chapter.title}`,
        detail,
        type: 'reading',
        estimatedMinutes: canDo,
        completed: false,
      });

      remaining -= canDo;
      minutesUsedToday += canDo;
      segmentIdx++;
      if (minutesUsedToday >= minutesPerDay) { currentDay++; minutesUsedToday = 0; }
    }
  }

  for (let r = 0; r < revisionDays; r++) {
    const chapter = chapters[r % chapters.length];
    const preview = chapter.topics.slice(0, 3).join(', ');
    tasks.push({
      id: `${level}-revision-${r}`,
      date: formatDate(addDays(start, readingDays + r)),
      level,
      chapterId: chapter.id,
      title: `Revise: ${chapter.title}`,
      detail: `Pages ${chapter.pageStart}–${chapter.pageEnd} · Focus: ${preview}`,
      type: 'revision',
      estimatedMinutes: minutesPerDay,
      completed: false,
    });
  }

  for (let m = 0; m < mockDays; m++) {
    tasks.push({
      id: `${level}-mock-${m}`,
      date: formatDate(addDays(start, readingDays + revisionDays + m)),
      level,
      chapterId: '',
      title: 'Mock Exam Practice',
      detail: 'Timed 20-question randomised exam across all chapters',
      type: 'mock_exam',
      estimatedMinutes: 60,
      completed: false,
    });
  }

  tasks.push({
    id: `${level}-deadline`,
    date: goal.targetExamDate,
    level,
    chapterId: '',
    title: 'Target Exam Date',
    type: 'exam_deadline',
    estimatedMinutes: 0,
    completed: false,
  });

  return tasks;
}

export function getTopicColorClasses(color: string) {
  const map: Record<string, { bg: string; text: string; border: string; dot: string; active: string; badge: string }> = {
    sky:    { bg: 'bg-sky-50',    text: 'text-sky-700',    border: 'border-sky-200',    dot: 'bg-sky-500',    active: 'bg-sky-600',    badge: 'bg-sky-100 text-sky-700' },
    violet: { bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200', dot: 'bg-violet-500', active: 'bg-violet-600', badge: 'bg-violet-100 text-violet-700' },
    emerald:{ bg: 'bg-emerald-50',text: 'text-emerald-700',border: 'border-emerald-200',dot: 'bg-emerald-500',active: 'bg-emerald-600',badge: 'bg-emerald-100 text-emerald-700' },
    rose:   { bg: 'bg-rose-50',   text: 'text-rose-700',   border: 'border-rose-200',   dot: 'bg-rose-500',   active: 'bg-rose-600',   badge: 'bg-rose-100 text-rose-700' },
    amber:  { bg: 'bg-amber-50',  text: 'text-amber-700',  border: 'border-amber-200',  dot: 'bg-amber-500',  active: 'bg-amber-600',  badge: 'bg-amber-100 text-amber-700' },
    indigo: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200', dot: 'bg-indigo-500', active: 'bg-indigo-600', badge: 'bg-indigo-100 text-indigo-700' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200', dot: 'bg-orange-500', active: 'bg-orange-600', badge: 'bg-orange-100 text-orange-700' },
  };
  return map[color] ?? map.sky;
}

export const TOPIC_COLORS = ['sky', 'violet', 'emerald', 'rose', 'amber', 'indigo', 'orange'];
