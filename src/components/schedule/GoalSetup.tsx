'use client';

import React, { useState, useMemo } from 'react';
import { CalendarDays, Clock, Target, AlertTriangle } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { TopicId, GoalSettings, Syllabus } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDate, getDaysBetween } from '@/lib/utils';

interface Props {
  level: TopicId;
  syllabus: Syllabus;
  onSaved: () => void;
}

export function GoalSetup({ level, syllabus, onSaved }: Props) {
  const { dispatch } = useAppState();
  const today = formatDate(new Date());

  const [startDate, setStartDate]     = useState(today);
  const [targetDate, setTargetDate]   = useState('');
  const [dailyMinutes, setDailyMinutes] = useState(60);

  const totalMinutes = syllabus.chapters.reduce((s, c) => s + c.estimatedMinutes, 0);
  const minTarget = formatDate(new Date(new Date(startDate + 'T00:00:00').getTime() + 7 * 86400000));

  const { daysAvailable, requiredMinutesPerDay, warning } = useMemo(() => {
    if (!targetDate || targetDate <= startDate) return { daysAvailable: 0, requiredMinutesPerDay: 0, warning: '' };
    const start = new Date(startDate + 'T00:00:00');
    const end   = new Date(targetDate + 'T00:00:00');
    const days = getDaysBetween(start, end);
    const readingDays = Math.floor(days * 0.7);
    const required = readingDays > 0 ? Math.ceil(totalMinutes / readingDays) : 9999;
    let warn = '';
    if (required > dailyMinutes * 1.5) {
      warn = `Tight schedule! You need ~${required} min/day of reading with this timeline.`;
    } else if (required > dailyMinutes) {
      warn = `Consider increasing daily time to ~${required} min to finish all chapters.`;
    }
    return { daysAvailable: days, requiredMinutesPerDay: required, warning: warn };
  }, [targetDate, startDate, dailyMinutes, totalMinutes]);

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

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
            <Target size={20} />
          </div>
          <div>
            <CardTitle>Set Your Exam Goal</CardTitle>
            <CardDescription>Configure your study schedule — {syllabus.title}</CardDescription>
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

        {/* Days available info */}
        {daysAvailable > 0 && (
          <div className="rounded-lg bg-sky-50 border border-sky-100 px-3 py-2 text-xs text-sky-700">
            <span className="font-medium">{daysAvailable} days</span> until exam ·{' '}
            {Math.floor(daysAvailable * 0.7)} reading · {Math.floor(daysAvailable * 0.2)} revision · {Math.max(0, daysAvailable - Math.floor(daysAvailable * 0.7) - Math.floor(daysAvailable * 0.2))} mock exams
          </div>
        )}

        {warning && (
          <div className="flex items-start gap-2 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2.5 text-xs text-amber-700">
            <AlertTriangle size={13} className="shrink-0 mt-0.5" />
            <span>{warning}</span>
          </div>
        )}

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
            <span>15 min</span><span>1 hour</span><span>2 hours</span><span>4 hours</span>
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
