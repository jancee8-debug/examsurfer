'use client';

import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { AppState, AppView, TopicId, Tab, GoalSettings, StudyTask, TestAttempt, ChapterProgress, Topic, ChapterNote } from '@/types';
import { loadState, saveState, generateStudyTasks, RichChapter } from './store';
import { formatDate } from './utils';

type Action =
  | { type: 'LOAD'; state: AppState }
  | { type: 'SET_VIEW'; view: AppView }
  | { type: 'SET_LEVEL'; level: TopicId }
  | { type: 'SET_TAB'; tab: Tab }
  | { type: 'SET_GOAL'; level: TopicId; goal: GoalSettings; chapters: RichChapter[] }
  | { type: 'TOGGLE_CHAPTER'; level: TopicId; chapterId: string }
  | { type: 'TOGGLE_TASK'; taskId: string }
  | { type: 'ADD_ATTEMPT'; attempt: TestAttempt }
  | { type: 'RESET_LEVEL'; level: TopicId }
  | { type: 'RESET_ALL' }
  | { type: 'ADD_TOPIC'; topic: Topic }
  | { type: 'DELETE_TOPIC'; topicId: TopicId }
  | { type: 'SAVE_CHAPTER_NOTE'; note: ChapterNote };

function addStudyDate(state: AppState): Pick<AppState, 'streak' | 'lastStudyDate' | 'streakHistory'> {
  const today = formatDate(new Date());
  if (state.lastStudyDate === today) {
    return { streak: state.streak, lastStudyDate: today, streakHistory: state.streakHistory };
  }
  const history = state.streakHistory.includes(today)
    ? state.streakHistory
    : [...state.streakHistory, today];
  return { streak: state.streak + 1, lastStudyDate: today, streakHistory: history };
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'LOAD':
      return action.state;

    case 'SET_VIEW':
      return { ...state, view: action.view };

    case 'SET_LEVEL':
      return { ...state, view: 'topic', activeLevel: action.level, activeTab: 'study' };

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

      return {
        ...state,
        chapterProgress: { ...state.chapterProgress, [action.level]: updated },
        ...addStudyDate(state),
      };
    }

    case 'TOGGLE_TASK':
      return {
        ...state,
        studyTasks: state.studyTasks.map(t =>
          t.id === action.taskId ? { ...t, completed: !t.completed } : t
        ),
        ...addStudyDate(state),
      };

    case 'ADD_ATTEMPT':
      return { ...state, testAttempts: [...state.testAttempts, action.attempt] };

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
        ...state,
        goalSettings: {},
        chapterProgress: {},
        studyTasks: [],
        testAttempts: [],
        streak: 0,
        lastStudyDate: '',
        streakHistory: [],
      };

    case 'ADD_TOPIC':
      return { ...state, topics: [...state.topics, action.topic] };

    case 'DELETE_TOPIC': {
      const remaining = state.topics.filter(t => t.id !== action.topicId);
      const gs = { ...state.goalSettings };
      const cp = { ...state.chapterProgress };
      delete gs[action.topicId];
      delete cp[action.topicId];
      return {
        ...state,
        topics: remaining,
        goalSettings: gs,
        chapterProgress: cp,
        studyTasks: state.studyTasks.filter(t => t.level !== action.topicId),
        testAttempts: state.testAttempts.filter(a => a.level !== action.topicId),
        activeLevel: state.activeLevel === action.topicId ? (remaining[0]?.id ?? 'entry') : state.activeLevel,
        view: state.activeLevel === action.topicId ? 'overview' : state.view,
      };
    }

    case 'SAVE_CHAPTER_NOTE': {
      const others = state.chapterNotes.filter(
        n => !(n.chapterId === action.note.chapterId && n.topicId === action.note.topicId)
      );
      return { ...state, chapterNotes: [...others, action.note] };
    }

    default:
      return state;
  }
}

interface ContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<ContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, loadState());

  useEffect(() => {
    // Dev-only: ?_seed=base64JSON in URL pre-seeds state for screenshots/demos
    if (typeof window !== 'undefined') {
      const param = new URLSearchParams(window.location.search).get('_seed');
      if (param) {
        try {
          const { topics: _ignored, ...patch } = JSON.parse(atob(param));
          dispatch({ type: 'LOAD', state: { ...loadState(), ...patch } });
          return;
        } catch { /* ignore */ }
      }
    }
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
