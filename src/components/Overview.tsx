'use client';

import React, { useState } from 'react';
import { CalendarRange, Plus, Trophy, CheckCircle2, Clock } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { Topic } from '@/types';
import { getTopicColorClasses } from '@/lib/store';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CreateTopicModal } from './CreateTopicModal';

export function Overview() {
  const { state, dispatch } = useAppState();
  const [showCreate, setShowCreate] = useState(false);

  const totalTasks = state.studyTasks.length;
  const doneTasks  = state.studyTasks.filter(t => t.completed).length;
  const totalAttempts = state.testAttempts.length;
  const passedAttempts = state.testAttempts.filter(a => a.passed).length;

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6">
      {/* Hero */}
      <div className="rounded-2xl bg-gradient-to-br from-sky-600 to-sky-700 p-6 text-white">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">Welcome back!</h1>
            <p className="text-sky-100 text-sm mt-1">Calm mind, high marks.</p>
          </div>
          <button
            onClick={() => dispatch({ type: 'SET_VIEW', view: 'master-calendar' })}
            className="flex items-center gap-2 rounded-lg bg-white/20 px-3 py-2 text-sm font-medium hover:bg-white/30 transition-colors shrink-0"
          >
            <CalendarRange size={15} />
            <span className="hidden sm:inline">Master Calendar</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: 'Tasks Done',   value: `${doneTasks}/${totalTasks}`,       icon: <CheckCircle2 size={14} /> },
            { label: 'Tests Passed', value: `${passedAttempts}/${totalAttempts}`, icon: <Trophy size={14} /> },
            { label: 'Day Streak',   value: `${state.streak}d`,                  icon: <Clock size={14} /> },
          ].map(({ label, value, icon }) => (
            <div key={label} className="rounded-lg bg-white/15 px-3 py-2.5 text-center">
              <div className="flex justify-center mb-1 text-sky-200">{icon}</div>
              <p className="text-lg font-bold">{value}</p>
              <p className="text-[10px] text-sky-200">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Topic grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-slate-700">Study Topics</h2>
          <Button size="sm" variant="outline" onClick={() => setShowCreate(true)}>
            <Plus size={13} /> Add Topic
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {state.topics.map(topic => (
            <TopicCard key={topic.id} topic={topic} />
          ))}

          {/* Add card */}
          <button
            onClick={() => setShowCreate(true)}
            className="rounded-2xl border-2 border-dashed border-slate-200 p-5 text-slate-400 hover:border-sky-300 hover:text-sky-600 transition-colors flex flex-col items-center justify-center gap-2 min-h-[140px]"
          >
            <Plus size={20} />
            <span className="text-sm font-medium">Add Study Topic</span>
            <span className="text-xs text-center">Upload a PDF or enter your syllabus manually</span>
          </button>
        </div>
      </div>

      {showCreate && <CreateTopicModal onClose={() => setShowCreate(false)} />}
    </div>
  );
}

function TopicCard({ topic }: { topic: Topic }) {
  const { state, dispatch } = useAppState();
  const colors = getTopicColorClasses(topic.color);

  const progress = state.chapterProgress[topic.id] || [];
  const completed = progress.filter(p => p.completed).length;
  const total = topic.syllabus?.chapters?.length ?? 0;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  const attempts = state.testAttempts.filter(a => a.level === topic.id);
  const bestScore = attempts.length > 0
    ? Math.max(...attempts.map(a => Math.round((a.score / a.total) * 100)))
    : null;

  const tasks = state.studyTasks.filter(t => t.level === topic.id);
  const doneTasks = tasks.filter(t => t.completed).length;
  const goal = state.goalSettings[topic.id];

  function open() {
    dispatch({ type: 'SET_LEVEL', level: topic.id });
  }

  return (
    <div className={cn('rounded-2xl border p-5 bg-white flex flex-col gap-4', colors.border)}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className={cn('h-3 w-3 rounded-full shrink-0 mt-0.5', colors.dot)} />
          <div>
            <p className="text-sm font-semibold text-slate-900 leading-tight">{topic.name}</p>
            <p className="text-[11px] text-slate-400 mt-0.5">{total} chapters</p>
          </div>
        </div>
        {topic.isBuiltIn && (
          <span className={cn('text-[10px] font-medium px-2 py-0.5 rounded-full', colors.badge)}>
            Built-in
          </span>
        )}
      </div>

      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-slate-500">
          <span>Chapter progress</span>
          <span className="font-medium text-slate-700">{completed}/{total}</span>
        </div>
        <Progress value={pct} className="h-1.5" />
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        {bestScore !== null && (
          <div className="rounded-lg bg-slate-50 px-2.5 py-2">
            <p className="text-slate-400 mb-0.5">Best score</p>
            <p className={cn('font-bold', bestScore >= 80 ? 'text-emerald-600' : 'text-orange-500')}>
              {bestScore}%
            </p>
          </div>
        )}
        {tasks.length > 0 && (
          <div className="rounded-lg bg-slate-50 px-2.5 py-2">
            <p className="text-slate-400 mb-0.5">Tasks</p>
            <p className="font-bold text-slate-700">{doneTasks}/{tasks.length}</p>
          </div>
        )}
        {goal && (
          <div className="rounded-lg bg-slate-50 px-2.5 py-2 col-span-2">
            <p className="text-slate-400 mb-0.5">Exam target</p>
            <p className="font-medium text-slate-700">
              {new Date(goal.targetExamDate + 'T00:00:00').toLocaleDateString('default', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        )}
      </div>

      <button
        onClick={open}
        className={cn(
          'mt-auto w-full rounded-lg py-2 text-sm font-medium transition-colors',
          colors.active, 'text-white hover:opacity-90'
        )}
      >
        Open Topic →
      </button>
    </div>
  );
}
