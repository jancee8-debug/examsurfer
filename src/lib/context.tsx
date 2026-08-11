'use client';

import React, { createContext, useContext, useEffect, useReducer, useCallback } from 'react';
import { AppState, Level, Tab, GoalSettings, StudyTask, TestAttempt, ChapterProgress } from '@/types';
import { loadState, saveState, generateStudyTasks, RichChapter } from './store';
import { formatDate } from './utils';

// ─── Action types ─────────────────────────────────────────────────────────────
type Action =
  | { type: 'SET_LEVEL'; level: Level }
  | { type: 'SET_TAB'; tab: Tab }
  | { type: 'SET_GOAL'; level: Level; goal: GoalSettings; chapters: RichChapter[] }
  | { type: 'TOGGLE_CHAPTER'; level: Level; chapterId: string }
  | { type: 'TOGGLE_TASK'; taskId: string }
  | { type: 'ADD_ATTEMPT'; attempt: TestAttempt }
  | { type: 'RESET_LEVEL'; level: Level }
  | { type: 'RESET_ALL' }
  | { type: 'LOAD'; state: AppState };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'LOAD':
      return action.state;

    case 'SET_LEVEL':
      return { ...state, activeLevel: action.level, activeTab: 'study' };

    case 'SET_TAB':
      return { ...state, activeTab: action.tab };

    case 'SET_GOAL': {
      const newTasks = generateStudyTasks(action.level, action.goal, action.chapters);
      const existingTasks = state.studyTasks.filter(t => t.level !== action.level);
      return {
        ...state,
        goalSettings: { ...state.goalSettings, [action.level]: action.goal },
        studyTasks: [...existingTasks, ...newTasks],
      };
    }

    case 'TOGGLE_CHAPTER': {
      const progress = state.chapterProgress[action.level] || [];
      const existing = progress.find(p => p.chapterId === action.chapterId);
      const updated: ChapterProgress[] = existing
        ? progress.map(p =>
            p.chapterId === action.chapterId
              ? { ...p, completed: !p.completed, completedAt: !p.completed ? new Date().toISOString() : undefined }
              : p
          )
        : [...progress, { chapterId: action.chapterId, completed: true, completedAt: new Date().toISOString() }];

      const today = formatDate(new Date());
      const newStreak = state.lastStudyDate === today ? state.streak : state.streak + 1;

      return {
        ...state,
        chapterProgress: { ...state.chapterProgress, [action.level]: updated },
        streak: newStreak,
        lastStudyDate: today,
      };
    }

    case 'TOGGLE_TASK': {
      const today = formatDate(new Date());
      const newStreak = state.lastStudyDate === today ? state.streak : state.streak + 1;
      return {
        ...state,
        studyTasks: state.studyTasks.map(t =>
          t.id === action.taskId ? { ...t, completed: !t.completed } : t
        ),
        streak: newStreak,
        lastStudyDate: today,
      };
    }

    case 'ADD_ATTEMPT': {
      return {
        ...state,
        testAttempts: [...state.testAttempts, action.attempt],
      };
    }

    case 'RESET_LEVEL':
      return {
        ...state,
        goalSettings: { ...state.goalSettings, [action.level]: null },
        chapterProgress: { ...state.chapterProgress, [action.level]: [] },
        studyTasks: state.studyTasks.filter(t => t.level !== action.level),
        testAttempts: state.testAttempts.filter(a => a.level !== action.level),
      };

    case 'RESET_ALL':
      return {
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

    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────
interface ContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<ContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, loadState());

  useEffect(() => {
    const saved = loadState();
    dispatch({ type: 'LOAD', state: saved });
  }, []);

  useEffect(() => {
    saveState(state);
  }, [state]);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used within AppProvider');
  return ctx;
}
