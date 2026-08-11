'use client';

import React from 'react';
import { Trophy, Target, TrendingUp, BarChart2, RotateCcw, CheckCircle2, Clock } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { Level, Syllabus, TestAttempt } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Props { level: Level; syllabus: Syllabus }

function ScoreBar({ attempt }: { attempt: TestAttempt }) {
  const pct = Math.round((attempt.score / attempt.total) * 100);
  return (
    <div className="flex-1 min-w-0">
      <div className="flex items-center justify-between text-xs mb-1">
        <span className="text-slate-500 truncate">
          {new Date(attempt.date).toLocaleDateString()} {new Date(attempt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
        <span className={cn('font-semibold', attempt.passed ? 'text-emerald-600' : 'text-orange-500')}>
          {pct}%
        </span>
      </div>
      <div className="relative h-2 rounded-full bg-slate-100 overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all', attempt.passed ? 'bg-emerald-500' : 'bg-orange-400')}
          style={{ width: `${pct}%` }}
        />
        <div className="absolute top-0 h-full w-px bg-orange-300" style={{ left: '80%' }} />
      </div>
      <div className="flex items-center justify-between text-[10px] text-slate-400 mt-0.5">
        <span>{attempt.score}/{attempt.total} correct</span>
        <Badge variant={attempt.passed ? 'success' : 'warning'} className="text-[9px] px-1.5 py-0">
          {attempt.passed ? 'PASS' : 'FAIL'}
        </Badge>
      </div>
    </div>
  );
}

export function Analytics({ level, syllabus }: Props) {
  const { state, dispatch } = useAppState();
  const attempts = state.testAttempts.filter(a => a.level === level);
  const progress = state.chapterProgress[level] || [];
  const completedChapters = progress.filter(p => p.completed).length;
  const totalChapters = syllabus.chapters.length;
  const tasks = state.studyTasks.filter(t => t.level === level);

  const bestScore  = attempts.length > 0 ? Math.max(...attempts.map(a => Math.round((a.score / a.total) * 100))) : 0;
  const avgScore   = attempts.length > 0 ? Math.round(attempts.reduce((s, a) => s + (a.score / a.total) * 100, 0) / attempts.length) : 0;
  const passCount  = attempts.filter(a => a.passed).length;
  const studyMinutes = tasks.filter(t => t.completed).reduce((s, t) => s + t.estimatedMinutes, 0);

  const trendData = attempts.slice(-8).map(a => Math.round((a.score / a.total) * 100));
  const maxVal    = Math.max(...trendData, 100);

  return (
    <div className="space-y-5">
      {/* Summary stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Best Score',  value: attempts.length ? `${bestScore}%` : '—',               icon: <Trophy size={16} />,   color: 'text-amber-500',   bg: 'bg-amber-50' },
          { label: 'Avg Score',   value: attempts.length ? `${avgScore}%` : '—',                icon: <TrendingUp size={16} />, color: 'text-sky-500',    bg: 'bg-sky-50' },
          { label: 'Pass Rate',   value: attempts.length ? `${passCount}/${attempts.length}` : '—', icon: <Target size={16} />,   color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Study Time',  value: `${Math.round(studyMinutes / 60)}h`,                   icon: <Clock size={16} />,    color: 'text-violet-500',  bg: 'bg-violet-50' },
        ].map(({ label, value, icon, color, bg }) => (
          <Card key={label}>
            <CardContent className="pt-4 pb-3">
              <div className={cn('mb-2 flex h-8 w-8 items-center justify-center rounded-lg', bg, color)}>
                {icon}
              </div>
              <p className="text-xl font-bold text-slate-900">{value}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">{label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chapter progress */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <CheckCircle2 size={16} className="text-sky-500" />
            Chapter Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Completed</span>
            <span className="font-semibold text-slate-900">{completedChapters} / {totalChapters}</span>
          </div>
          <Progress value={(completedChapters / totalChapters) * 100} className="h-3" />
          <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
            {syllabus.chapters.map(ch => {
              const done = progress.find(p => p.chapterId === ch.id)?.completed;
              return (
                <div
                  key={ch.id}
                  className={cn(
                    'flex items-center gap-1.5 rounded-md px-2 py-1.5',
                    done ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-50 text-slate-500'
                  )}
                >
                  <div className={cn('h-1.5 w-1.5 rounded-full shrink-0', done ? 'bg-emerald-500' : 'bg-slate-300')} />
                  <span className="truncate text-[11px]">{ch.title}</span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Score trend */}
      {trendData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <BarChart2 size={16} className="text-sky-500" />
              Score Trend (Last {trendData.length} attempts)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-1.5 h-24">
              {trendData.map((score, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[9px] text-slate-400">{score}%</span>
                  <div
                    className={cn('w-full rounded-t', score >= 80 ? 'bg-emerald-400' : 'bg-orange-400')}
                    style={{ height: `${(score / maxVal) * 80}px` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-400">
              <div className="h-px w-full bg-slate-200" />
              <span className="shrink-0">80% pass line</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Attempt history */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm">Attempt History</CardTitle>
            {attempts.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-red-500 hover:text-red-600"
                onClick={() => {
                  if (confirm('Clear all test history for this level?')) {
                    dispatch({ type: 'RESET_LEVEL', level });
                  }
                }}
              >
                <RotateCcw size={12} /> Clear
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {attempts.length === 0 ? (
            <p className="text-sm text-slate-400">No attempts yet. Take a mock test to see your history here.</p>
          ) : (
            <div className="space-y-3">
              {[...attempts].reverse().map(attempt => (
                <ScoreBar key={attempt.id} attempt={attempt} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Reset cycle */}
      <div className="rounded-xl border border-red-100 bg-red-50 p-4">
        <h3 className="text-sm font-semibold text-red-700 mb-1">Reset Cycle</h3>
        <p className="text-xs text-red-600 mb-3">
          Clear all progress, tasks, and test history for this level to start a new exam cycle.
        </p>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => {
            if (confirm(`Reset all ${level} level data? This cannot be undone.`)) {
              dispatch({ type: 'RESET_LEVEL', level });
            }
          }}
        >
          Reset {level === 'entry' ? 'Entry' : 'Intermediate'} Level
        </Button>
      </div>
    </div>
  );
}
