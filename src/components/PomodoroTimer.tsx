'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Timer, X, Play, Pause, RotateCcw, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

type Mode = 'pomodoro' | 'short' | 'long' | 'free';

const MODES: { id: Mode; label: string; minutes: number }[] = [
  { id: 'pomodoro', label: 'Pomodoro',    minutes: 25 },
  { id: 'short',    label: 'Short Break', minutes: 5  },
  { id: 'long',     label: 'Long Break',  minutes: 15 },
  { id: 'free',     label: 'Free Run',    minutes: 0  },
];

export function PomodoroTimer() {
  const [open, setOpen]       = useState(false);
  const [mode, setMode]       = useState<Mode>('pomodoro');
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(25 * 60);
  const [elapsed, setElapsed] = useState(0); // for free run
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const modeConfig = MODES.find(m => m.id === mode)!;
  const isFree = mode === 'free';

  const reset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setRunning(false);
    setFinished(false);
    setSeconds(modeConfig.minutes * 60);
    setElapsed(0);
  }, [modeConfig.minutes]);

  useEffect(() => { reset(); }, [mode]);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        if (isFree) {
          setElapsed(e => e + 1);
        } else {
          setSeconds(s => {
            if (s <= 1) {
              clearInterval(intervalRef.current!);
              setRunning(false);
              setFinished(true);
              return 0;
            }
            return s - 1;
          });
        }
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, isFree]);

  const displaySeconds = isFree ? elapsed : seconds;
  const mm = String(Math.floor(displaySeconds / 60)).padStart(2, '0');
  const ss = String(displaySeconds % 60).padStart(2, '0');

  const totalSecs = modeConfig.minutes * 60 || 1;
  const progress  = isFree ? 0 : ((totalSecs - seconds) / totalSecs) * 100;

  const radius = 28;
  const circ   = 2 * Math.PI * radius;
  const dash   = circ - (progress / 100) * circ;

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className={cn(
          'fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium shadow-lg transition-all',
          running ? 'bg-sky-600 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
        )}
        title="Study Timer"
      >
        <Timer size={15} />
        {running ? `${mm}:${ss}` : 'Timer'}
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 w-72 rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
        <div className="flex items-center gap-2 text-slate-700">
          <Timer size={15} />
          <span className="text-sm font-semibold">Study Timer</span>
        </div>
        <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-700 transition-colors">
          <ChevronDown size={16} />
        </button>
      </div>

      {/* Mode tabs */}
      <div className="flex gap-1 px-3 pt-3">
        {MODES.map(m => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={cn(
              'flex-1 rounded-md py-1 text-[10px] font-medium transition-colors',
              mode === m.id ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            )}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Timer display */}
      <div className="flex flex-col items-center py-5 gap-4">
        <div className="relative">
          <svg width="80" height="80" className="-rotate-90">
            <circle cx="40" cy="40" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="5" />
            {!isFree && (
              <circle
                cx="40" cy="40" r={radius}
                fill="none"
                stroke={finished ? '#10b981' : '#0284c7'}
                strokeWidth="5"
                strokeDasharray={circ}
                strokeDashoffset={dash}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            )}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={cn('text-xl font-bold tabular-nums', finished ? 'text-emerald-600' : 'text-slate-900')}>
              {mm}:{ss}
            </span>
          </div>
        </div>

        {finished && (
          <p className="text-xs font-medium text-emerald-600 animate-pulse">
            ✓ Session complete!
          </p>
        )}

        {/* Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={reset}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors"
          >
            <RotateCcw size={14} />
          </button>
          <button
            onClick={() => { setRunning(r => !r); setFinished(false); }}
            className={cn(
              'flex h-12 w-12 items-center justify-center rounded-full text-white transition-colors shadow-md',
              running ? 'bg-slate-600 hover:bg-slate-700' : 'bg-sky-600 hover:bg-sky-700'
            )}
          >
            {running ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
          </button>
          <div className="h-9 w-9" /> {/* spacer */}
        </div>
      </div>

      {/* Mode label */}
      <div className="px-4 pb-4 text-center">
        <p className="text-[11px] text-slate-400">
          {mode === 'pomodoro' && 'Focus for 25 minutes, then take a break'}
          {mode === 'short'    && 'Rest for 5 minutes'}
          {mode === 'long'     && 'Longer rest — well deserved!'}
          {mode === 'free'     && 'Free run — study as long as you like'}
        </p>
      </div>
    </div>
  );
}
