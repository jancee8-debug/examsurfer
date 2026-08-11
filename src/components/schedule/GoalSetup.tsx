'use client';

import React, { useState } from 'react';
import { CalendarDays, Clock, Target } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { Level, GoalSettings, Syllabus } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';

interface Props {
  level: Level;
  syllabus: Syllabus;
  onSaved: () => void;
}

export function GoalSetup({ level, syllabus, onSaved }: Props) {
  const { dispatch } = useAppState();
  const today = formatDate(new Date());

  const [startDate, setStartDate] = useState(today);
  const [targetDate, setTargetDate] = useState('');
  const [dailyMinutes, setDailyMinutes] = useState(60);

  function handleSave() {
    if (!targetDate || targetDate <= startDate) return;
    const goal: GoalSettings = {
      targetExamDate: targetDate,
      dailyStudyMinutes: dailyMinutes,
      startDate,
    };
    dispatch({
      type: 'SET_GOAL',
      level,
      goal,
      chapters: syllabus.chapters.map(c => ({
        id: c.id,
        title: c.title,
        estimatedMinutes: c.estimatedMinutes,
        topics: c.topics,
        pageStart: c.pageStart,
        pageEnd: c.pageEnd,
      })),
    });
    onSaved();
  }

  const minTarget = formatDate(new Date(new Date(startDate).getTime() + 7 * 86400000));

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
            <Target size={20} />
          </div>
          <div>
            <CardTitle>Set Your Exam Goal</CardTitle>
            <CardDescription>Configure your study schedule for {level === 'entry' ? 'Entry' : 'Intermediate'} Level</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
              <CalendarDays size={13} /> Start Date
            </label>
            <input
              type="date"
              value={startDate}
              min={today}
              onChange={e => setStartDate(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
              <Target size={13} /> Target Exam Date
            </label>
            <input
              type="date"
              value={targetDate}
              min={minTarget}
              onChange={e => setTargetDate(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="flex items-center justify-between text-xs font-medium text-slate-700">
            <span className="flex items-center gap-1.5"><Clock size={13} /> Daily Study Time</span>
            <span className="font-semibold text-sky-600">{dailyMinutes} min / day</span>
          </label>
          <input
            type="range"
            min={15}
            max={240}
            step={15}
            value={dailyMinutes}
            onChange={e => setDailyMinutes(Number(e.target.value))}
            className="w-full accent-sky-600"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>15 min</span>
            <span>1 hour</span>
            <span>2 hours</span>
            <span>4 hours</span>
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600 space-y-1">
          <p className="font-semibold text-slate-700 mb-1">Schedule Distribution</p>
          <div className="flex gap-3 flex-wrap">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-sky-500" />70% Reading</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-violet-500" />20% Revision</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-orange-500" />10% Mock Tests</span>
          </div>
        </div>

        <Button
          onClick={handleSave}
          disabled={!targetDate || targetDate <= startDate}
          className="w-full"
        >
          Generate Study Schedule
        </Button>
      </CardContent>
    </Card>
  );
}
