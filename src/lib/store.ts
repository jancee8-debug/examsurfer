'use client';

import { AppState, Level, Tab, GoalSettings, ChapterProgress, StudyTask, TestAttempt } from '@/types';
import { formatDate, addDays, getDaysBetween } from './utils';

const STORAGE_KEY = 'fsb_app_state';

const defaultState: AppState = {
  activeLevel: 'entry',
  activeTab: 'study',
  entryPassed: false,
  goalSettings: { entry: null, intermediate: null },
  chapterProgress: { entry: [], intermediate: [] },
  studyTasks: [],
  testAttempts: [],
  streak: 0,
  lastStudyDate: '',
};

export function loadState(): AppState {
  if (typeof window === 'undefined') return defaultState;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return defaultState;
    return { ...defaultState, ...JSON.parse(saved) };
  } catch {
    return defaultState;
  }
}

export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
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
  level: Level,
  goal: GoalSettings,
  chapters: RichChapter[]
): StudyTask[] {
  const start = new Date(goal.startDate);
  const end = new Date(goal.targetExamDate);
  const totalDays = getDaysBetween(start, end);
  if (totalDays <= 0 || chapters.length === 0) return [];

  const readingDays = Math.floor(totalDays * 0.7);
  const revisionDays = Math.floor(totalDays * 0.2);
  const mockDays = totalDays - readingDays - revisionDays;

  const tasks: StudyTask[] = [];
  let dayIdx = 0;

  const minutesPerDay = goal.dailyStudyMinutes;
  let currentDay = 0;
  let minutesUsedToday = 0;

  for (const chapter of chapters) {
    const totalTopics = chapter.topics.length;
    const totalPages = chapter.pageEnd - chapter.pageStart + 1;
    let remaining = chapter.estimatedMinutes;
    let segmentIdx = 0;

    while (remaining > 0 && currentDay < readingDays) {
      const canDo = Math.min(remaining, minutesPerDay - minutesUsedToday);
      if (canDo <= 0) {
        currentDay++;
        minutesUsedToday = 0;
        continue;
      }

      // Proportionally allocate topics and pages for this segment
      const fraction = canDo / chapter.estimatedMinutes;
      const topicsForSegment = Math.max(1, Math.round(totalTopics * fraction));
      const pagesForSegment = Math.max(1, Math.round(totalPages * fraction));
      const topicOffset = Math.min(segmentIdx * topicsForSegment, totalTopics - 1);
      const pageOffset = Math.round((remaining / chapter.estimatedMinutes) * totalPages);
      const segStart = chapter.pageEnd - pageOffset + 1;
      const segEnd = Math.min(chapter.pageEnd, segStart + pagesForSegment - 1);
      const topicSlice = chapter.topics.slice(topicOffset, topicOffset + topicsForSegment);

      const detail = `Pages ${segStart}–${segEnd} · Topics: ${topicSlice.join(', ')}`;

      const taskDate = formatDate(addDays(start, currentDay));
      tasks.push({
        id: `${level}-reading-${chapter.id}-${dayIdx++}`,
        date: taskDate,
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
      if (minutesUsedToday >= minutesPerDay) {
        currentDay++;
        minutesUsedToday = 0;
      }
    }
  }

  // Revision tasks — cycle through chapters, show key terms summary
  for (let r = 0; r < revisionDays; r++) {
    const chapter = chapters[r % chapters.length];
    const keyTermsPreview = chapter.topics.slice(0, 3).join(', ');
    const taskDate = formatDate(addDays(start, readingDays + r));
    tasks.push({
      id: `${level}-revision-${r}`,
      date: taskDate,
      level,
      chapterId: chapter.id,
      title: `Revise: ${chapter.title}`,
      detail: `Pages ${chapter.pageStart}–${chapter.pageEnd} · Focus: ${keyTermsPreview}`,
      type: 'revision',
      estimatedMinutes: minutesPerDay,
      completed: false,
    });
  }

  // Mock exam tasks
  for (let m = 0; m < mockDays; m++) {
    const taskDate = formatDate(addDays(start, readingDays + revisionDays + m));
    tasks.push({
      id: `${level}-mock-${m}`,
      date: taskDate,
      level,
      chapterId: '',
      title: 'Mock Exam Practice',
      detail: 'Timed 20-question randomised exam across all chapters',
      type: 'mock_exam',
      estimatedMinutes: 60,
      completed: false,
    });
  }

  // Exam deadline marker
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

export function calculateStreak(lastStudyDate: string, currentStreak: number): number {
  if (!lastStudyDate) return 0;
  const today = formatDate(new Date());
  const yesterday = formatDate(addDays(new Date(), -1));
  if (lastStudyDate === today) return currentStreak;
  if (lastStudyDate === yesterday) return currentStreak; // still active
  return 0; // streak broken
}
