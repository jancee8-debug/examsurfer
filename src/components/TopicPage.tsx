'use client';

import React from 'react';
import { useAppState } from '@/lib/context';
import { StudyContent } from './study/StudyContent';
import { ScheduleTab } from './schedule/ScheduleTab';
import { MockTest } from './test/MockTest';
import { Analytics } from './analytics/Analytics';

export function TopicPage() {
  const { state } = useAppState();
  const { activeLevel, activeTab, topics } = state;

  const topic = topics.find(t => t.id === activeLevel);
  if (!topic) return (
    <div className="p-6 text-sm text-slate-400">Topic not found.</div>
  );

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto">
      {activeTab === 'study'     && <StudyContent syllabus={topic.syllabus} />}
      {activeTab === 'schedule'  && <ScheduleTab level={activeLevel} syllabus={topic.syllabus} />}
      {activeTab === 'test'      && <MockTest questions={topic.questions} level={activeLevel} />}
      {activeTab === 'analytics' && <Analytics level={activeLevel} syllabus={topic.syllabus} />}
    </div>
  );
}
