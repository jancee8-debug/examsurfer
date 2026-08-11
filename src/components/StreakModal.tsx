'use client';

import React, { useMemo } from 'react';
import { X, Flame, Trophy, Calendar } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { formatDate, addDays } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface Props {
  onClose: () => void;
}

function calcLongestStreak(history: string[]): number {
  if (history.length === 0) return 0;
  const sorted = [...new Set(history)].sort();
  let longest = 1;
  let current = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1] + 'T00:00:00');
    const curr = new Date(sorted[i]     + 'T00:00:00');
    const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);
    if (diff === 1) { current++; longest = Math.max(longest, current); }
    else current = 1;
  }
  return longest;
}

export function StreakModal({ onClose }: Props) {
  const { state } = useAppState();
  const { streak, streakHistory } = state;

  const longest = useMemo(() => calcLongestStreak(streakHistory), [streakHistory]);

  // Last 35 days for heatmap (5 weeks)
  const today = new Date();
  const days35 = useMemo(() => {
    return Array.from({ length: 35 }, (_, i) => {
      const d = addDays(today, i - 34);
      return formatDate(d);
    });
  }, []);

  const historySet = new Set(streakHistory);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-sm rounded-2xl bg-white shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Flame size={18} className="text-orange-500" />
            <h2 className="text-base font-semibold text-slate-900">Study Streak</h2>
          </div>
          <button onClick={onClose} className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-slate-100 text-slate-400">
            <X size={16} />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-orange-50 border border-orange-100 p-4 text-center">
              <Flame size={20} className="text-orange-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-orange-600">{streak}</p>
              <p className="text-xs text-orange-500 mt-0.5">Current streak</p>
            </div>
            <div className="rounded-xl bg-amber-50 border border-amber-100 p-4 text-center">
              <Trophy size={20} className="text-amber-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-amber-600">{longest}</p>
              <p className="text-xs text-amber-500 mt-0.5">Longest streak</p>
            </div>
          </div>

          {/* Days total */}
          <div className="rounded-xl bg-slate-50 p-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-600">
              <Calendar size={15} />
              <span className="text-sm">Total study days</span>
            </div>
            <span className="text-sm font-bold text-slate-900">{new Set(streakHistory).size}</span>
          </div>

          {/* Heatmap — last 35 days */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">Last 5 weeks</p>
            <div className="grid grid-cols-7 gap-1">
              {['S','M','T','W','T','F','S'].map((d, i) => (
                <div key={i} className="text-center text-[9px] text-slate-400 font-medium">{d}</div>
              ))}
              {/* align to correct weekday */}
              {Array.from({ length: new Date(days35[0] + 'T00:00:00').getDay() }).map((_, i) => (
                <div key={`gap-${i}`} />
              ))}
              {days35.map(dateStr => {
                const active = historySet.has(dateStr);
                const isToday = dateStr === formatDate(new Date());
                return (
                  <div
                    key={dateStr}
                    title={dateStr}
                    className={cn(
                      'h-6 w-full rounded-sm',
                      active ? 'bg-orange-400' : 'bg-slate-100',
                      isToday && 'ring-2 ring-sky-500 ring-offset-1'
                    )}
                  />
                );
              })}
            </div>
            <div className="flex items-center justify-end gap-2 mt-2 text-[10px] text-slate-400">
              <span className="h-3 w-3 rounded-sm bg-slate-100 inline-block" /> No activity
              <span className="h-3 w-3 rounded-sm bg-orange-400 inline-block" /> Active
            </div>
          </div>

          {streak === 0 ? (
            <p className="text-xs text-slate-400 text-center">Complete a task today to start your streak!</p>
          ) : streak >= 7 ? (
            <p className="text-xs text-emerald-600 text-center font-medium">🎉 Amazing! Keep the momentum going!</p>
          ) : (
            <p className="text-xs text-slate-500 text-center">Keep going! You're building a great habit.</p>
          )}
        </div>
      </div>
    </div>
  );
}
