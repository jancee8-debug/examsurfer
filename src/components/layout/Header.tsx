'use client';

import React from 'react';
import { BookOpen, CalendarDays, ClipboardList, BarChart2, Menu } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { Tab } from '@/types';
import { cn } from '@/lib/utils';

interface HeaderProps {
  onMenuClick: () => void;
}

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'study', label: 'Study Content', icon: <BookOpen size={15} /> },
  { id: 'schedule', label: 'Schedule', icon: <CalendarDays size={15} /> },
  { id: 'test', label: 'Mock Test', icon: <ClipboardList size={15} /> },
  { id: 'analytics', label: 'Analytics', icon: <BarChart2 size={15} /> },
];

export function Header({ onMenuClick }: HeaderProps) {
  const { state, dispatch } = useAppState();
  const { activeTab, activeLevel } = state;

  const levelLabel = activeLevel === 'entry' ? 'Entry Level' : 'Intermediate Level';

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden flex h-8 w-8 items-center justify-center rounded-md hover:bg-slate-100 text-slate-500"
        >
          <Menu size={20} />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-sm font-semibold text-slate-900 truncate">{levelLabel}</h1>
        </div>
      </div>

      <div className="flex gap-0 border-t border-slate-100 overflow-x-auto scrollbar-none">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => dispatch({ type: 'SET_TAB', tab: tab.id })}
            className={cn(
              'flex items-center gap-1.5 whitespace-nowrap px-4 py-2.5 text-xs font-medium transition-colors border-b-2',
              activeTab === tab.id
                ? 'border-sky-600 text-sky-600'
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
            )}
          >
            {tab.icon}
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>
    </header>
  );
}
