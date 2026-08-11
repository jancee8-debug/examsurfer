'use client';

import React, { useState } from 'react';
import { Syllabus, Question } from '@/types';
import { Sidebar } from './layout/Sidebar';
import { Header } from './layout/Header';
import { MobileDrawer } from './layout/MobileDrawer';
import { LevelPage } from './LevelPage';

interface Props {
  entrySyllabus: Syllabus;
  intermediarySyllabus: Syllabus;
  entryQuestions: Question[];
  intermediaryQuestions: Question[];
}

export function AppShell({ entrySyllabus, intermediarySyllabus, entryQuestions, intermediaryQuestions }: Props) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex">
        <Sidebar />
      </div>

      {/* Mobile Drawer */}
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header onMenuClick={() => setDrawerOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          <LevelPage
            entrySyllabus={entrySyllabus}
            intermediarySyllabus={intermediarySyllabus}
            entryQuestions={entryQuestions}
            intermediaryQuestions={intermediaryQuestions}
          />
        </main>
      </div>
    </div>
  );
}
