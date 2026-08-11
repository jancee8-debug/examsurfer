'use client';

import React, { useState } from 'react';
import { useAppState } from '@/lib/context';
import { Sidebar } from './layout/Sidebar';
import { Header } from './layout/Header';
import { MobileDrawer } from './layout/MobileDrawer';
import { Overview } from './Overview';
import { TopicPage } from './TopicPage';
import { MasterCalendar } from './MasterCalendar';
import { PomodoroTimer } from './PomodoroTimer';

export function AppShell() {
  const { state } = useAppState();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      <div className="hidden lg:flex">
        <Sidebar />
      </div>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {state.view === 'topic' && (
          <Header onMenuClick={() => setDrawerOpen(true)} />
        )}
        {state.view !== 'topic' && (
          <OverviewHeader onMenuClick={() => setDrawerOpen(true)} />
        )}

        <main className="flex-1 overflow-y-auto">
          {state.view === 'overview' && <Overview />}
          {state.view === 'topic' && <TopicPage />}
          {state.view === 'master-calendar' && <MasterCalendar />}
        </main>
      </div>

      <PomodoroTimer />
    </div>
  );
}

function OverviewHeader({ onMenuClick }: { onMenuClick: () => void }) {
  const { state, dispatch } = useAppState();
  const title = state.view === 'master-calendar' ? 'Master Study Calendar' : 'My Study Topics';

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden flex h-8 w-8 items-center justify-center rounded-md hover:bg-slate-100 text-slate-500"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        {state.view === 'master-calendar' && (
          <button
            onClick={() => dispatch({ type: 'SET_VIEW', view: 'overview' })}
            className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back
          </button>
        )}
        <h1 className="text-sm font-semibold text-slate-900">{title}</h1>
      </div>
    </header>
  );
}
