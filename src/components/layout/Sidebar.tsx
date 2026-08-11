'use client';

import React from 'react';
import { BookOpen, TrendingUp, Settings, ChevronRight, Flame, Waves } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { Level } from '@/types';
import { cn } from '@/lib/utils';

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const { state, dispatch } = useAppState();
  const { activeLevel, streak } = state;

  function handleSelectLevel(level: Level) {
    dispatch({ type: 'SET_LEVEL', level });
    onClose?.();
  }

  const levels: { id: Level; label: string; sublabel: string; icon: React.ReactNode }[] = [
    { id: 'entry',        label: 'Entry Level',        sublabel: '7 chapters · 40h', icon: <BookOpen size={17} /> },
    { id: 'intermediate', label: 'Intermediate',        sublabel: '7 chapters · 56h', icon: <TrendingUp size={17} /> },
  ];

  return (
    <aside className="flex h-full flex-col bg-white border-r border-slate-200 w-64 shrink-0">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-100">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-600 shrink-0">
          <Waves size={17} className="text-white" />
        </div>
        <div>
          <p className="font-bold text-sm leading-tight text-slate-900">ExamSurfer</p>
          <p className="text-[11px] text-slate-400 leading-tight">Calm mind, high marks.</p>
        </div>
      </div>

      {/* Streak */}
      {streak > 0 && (
        <div className="mx-3 mt-3 flex items-center gap-2 rounded-lg bg-orange-50 border border-orange-100 px-3 py-2 text-orange-600">
          <Flame size={14} />
          <span className="text-xs font-semibold">{streak} day streak!</span>
        </div>
      )}

      {/* Level Selection */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400">Levels</p>

        {levels.map(({ id, label, sublabel, icon }) => (
          <button
            key={id}
            onClick={() => handleSelectLevel(id)}
            className={cn(
              'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              activeLevel === id
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            )}
          >
            <span className={activeLevel === id ? 'text-sky-100' : 'text-slate-400'}>{icon}</span>
            <div className="flex-1 text-left">
              <span className="block leading-tight">{label}</span>
              <span className={cn('text-[10px]', activeLevel === id ? 'text-sky-100' : 'text-slate-400')}>{sublabel}</span>
            </div>
            {activeLevel === id && <ChevronRight size={14} className="text-sky-200" />}
          </button>
        ))}
      </nav>

      {/* Bottom nav */}
      <div className="px-3 py-4 border-t border-slate-100">
        <button
          onClick={() => {
            dispatch({ type: 'SET_TAB', tab: 'analytics' });
            onClose?.();
          }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
        >
          <Settings size={17} className="text-slate-400" />
          <span>Global Progress</span>
        </button>
      </div>
    </aside>
  );
}
