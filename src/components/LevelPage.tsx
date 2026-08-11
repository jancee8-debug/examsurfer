'use client';

import React from 'react';
import { useAppState } from '@/lib/context';
import { Syllabus, Question } from '@/types';
import { StudyContent } from './study/StudyContent';
import { ScheduleTab } from './schedule/ScheduleTab';
import { MockTest } from './test/MockTest';
import { Analytics } from './analytics/Analytics';

interface Props {
  entrySyllabus: Syllabus;
  intermediarySyllabus: Syllabus;
  entryQuestions: Question[];
  intermediaryQuestions: Question[];
}

export function LevelPage({ entrySyllabus, intermediarySyllabus, entryQuestions, intermediaryQuestions }: Props) {
  const { state } = useAppState();
  const { activeLevel, activeTab } = state;

  const syllabus = activeLevel === 'entry' ? entrySyllabus : intermediarySyllabus;
  const questions = activeLevel === 'entry' ? entryQuestions : intermediaryQuestions;

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto">
      {activeTab === 'study' && <StudyContent syllabus={syllabus} />}
      {activeTab === 'schedule' && <ScheduleTab level={activeLevel} syllabus={syllabus} />}
      {activeTab === 'test' && <MockTest questions={questions} level={activeLevel} />}
      {activeTab === 'analytics' && <Analytics level={activeLevel} syllabus={syllabus} />}
    </div>
  );
}
