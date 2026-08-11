'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, BookOpen, RefreshCw, ClipboardList, Flag } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { StudyTask, TopicId } from '@/types';
import { getMonthDays, formatDate, isToday } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const TYPE_STYLES = {
  reading:       { bg: 'bg-sky-50 text-sky-700 border-blue-200',   dot: 'bg-sky-500',   icon: <BookOpen size={11} /> },
  revision:      { bg: 'bg-violet-50 text-violet-700 border-violet-200', dot: 'bg-violet-500', icon: <RefreshCw size={11} /> },
  mock_exam:     { bg: 'bg-orange-50 text-orange-700 border-orange-200', dot: 'bg-orange-500', icon: <ClipboardList size={11} /> },
  exam_deadline: { bg: 'bg-red-50 text-red-700 border-red-200',      dot: 'bg-red-500',    icon: <Flag size={11} /> },
};

interface Props { level: TopicId }

export function CalendarView({ level }: Props) {
  const { state, dispatch } = useAppState();
  const now = new Date();
  const [viewYear, setViewYear]   = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(formatDate(now));

  const tasks = state.studyTasks.filter(t => t.level === level);
  const tasksByDate: Record<string, StudyTask[]> = {};
  tasks.forEach(t => {
    if (!tasksByDate[t.date]) tasksByDate[t.date] = [];
    tasksByDate[t.date].push(t);
  });

  const monthDays     = getMonthDays(viewYear, viewMonth);
  const firstDayOfWeek = monthDays[0].getDay();

  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  }

  const selectedTasks    = selectedDate ? (tasksByDate[selectedDate] || []) : [];
  const totalTasks       = tasks.length;
  const completedTasks   = tasks.filter(t => t.completed).length;
  const completedMinutes = tasks.filter(t => t.completed).reduce((s, t) => s + t.estimatedMinutes, 0);

  return (
    <div className="space-y-4">
      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Tasks Done',  value: `${completedTasks}/${totalTasks}`, color: 'text-sky-600' },
          { label: 'Study Time',  value: `${Math.round(completedMinutes / 60)}h`, color: 'text-violet-600' },
          { label: 'Streak',      value: `${state.streak}d`,              color: 'text-orange-500' },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-3 text-center">
            <p className={cn('text-xl font-bold', color)}>{value}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 text-[11px]">
        {(Object.keys(TYPE_STYLES) as (keyof typeof TYPE_STYLES)[]).map(type => (
          <span key={type} className="flex items-center gap-1.5 text-slate-500">
            <span className={cn('h-2 w-2 rounded-full', TYPE_STYLES[type].dot)} />
            {type.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
          </span>
        ))}
      </div>

      {/* Calendar */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        {/* Month navigation */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
          <button onClick={prevMonth} className="p-1 rounded hover:bg-slate-100 text-slate-500">
            <ChevronLeft size={16} />
          </button>
          <span className="text-sm font-semibold text-slate-800">
            {new Date(viewYear, viewMonth).toLocaleString('default', { month: 'long', year: 'numeric' })}
          </span>
          <button onClick={nextMonth} className="p-1 rounded hover:bg-slate-100 text-slate-500">
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-slate-100">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="py-2 text-center text-[10px] font-semibold text-slate-400">{d}</div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7">
          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
            <div key={`pad-${i}`} className="h-14 border-r border-b border-slate-50" />
          ))}
          {monthDays.map(day => {
            const dateStr  = formatDate(day);
            const dayTasks = tasksByDate[dateStr] || [];
            const allDone  = dayTasks.length > 0 && dayTasks.every(t => t.completed);
            const today    = isToday(dateStr);
            const selected = selectedDate === dateStr;

            return (
              <button
                key={dateStr}
                onClick={() => setSelectedDate(dateStr)}
                className={cn(
                  'relative h-14 border-r border-b border-slate-50 p-1 text-left transition-colors hover:bg-slate-50',
                  selected && 'bg-sky-50',
                  allDone && !selected && 'bg-emerald-50/60'
                )}
              >
                <span className={cn(
                  'flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium',
                  today ? 'bg-sky-600 text-white' : 'text-slate-700'
                )}>
                  {day.getDate()}
                </span>
                <div className="flex flex-wrap gap-0.5 mt-0.5 px-0.5">
                  {dayTasks.slice(0, 3).map(t => (
                    <span
                      key={t.id}
                      className={cn('h-1.5 w-1.5 rounded-full', t.completed ? 'bg-emerald-400' : TYPE_STYLES[t.type].dot)}
                    />
                  ))}
                  {dayTasks.length > 3 && <span className="text-[8px] text-slate-400">+{dayTasks.length - 3}</span>}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected day tasks */}
      {selectedDate && (
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">
            {new Date(selectedDate + 'T00:00:00').toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' })}
          </h3>
          {selectedTasks.length === 0 ? (
            <p className="text-sm text-slate-400">No tasks scheduled for this day.</p>
          ) : (
            <div className="space-y-3">
              {selectedTasks.map(task => {
                const style = TYPE_STYLES[task.type];
                const isDeadline = task.type === 'exam_deadline';

                return (
                  <div
                    key={task.id}
                    className={cn(
                      'rounded-xl border p-3',
                      task.completed
                        ? 'border-emerald-200 bg-emerald-50'
                        : cn(style.bg, 'border')
                    )}
                  >
                    <div className="flex items-start gap-3">
                      {/* Type icon */}
                      <div className={cn(
                        'mt-0.5 flex h-6 w-6 items-center justify-center rounded-md shrink-0',
                        task.completed ? 'bg-emerald-100 text-emerald-600' : cn(style.bg, 'border', style.dot.replace('bg-', 'text-'))
                      )}>
                        {task.completed ? <CheckCircle2 size={13} /> : style.icon}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <p className={cn(
                          'text-sm font-semibold leading-snug',
                          task.completed ? 'line-through text-slate-400' : 'text-slate-800'
                        )}>
                          {task.title}
                        </p>
                        {task.detail && !task.completed && (
                          <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">{task.detail}</p>
                        )}
                        {task.estimatedMinutes > 0 && (
                          <p className={cn(
                            'mt-1 text-[11px]',
                            task.completed ? 'text-emerald-500' : 'text-slate-400'
                          )}>
                            {task.completed ? '✓ Completed' : `~${task.estimatedMinutes} min`}
                          </p>
                        )}
                      </div>

                      {/* Action button */}
                      {!isDeadline && (
                        task.completed ? (
                          <button
                            onClick={() => dispatch({ type: 'TOGGLE_TASK', taskId: task.id })}
                            className="shrink-0 text-[11px] text-slate-400 hover:text-slate-600 underline mt-0.5"
                          >
                            Undo
                          </button>
                        ) : (
                          <Button
                            size="sm"
                            variant="success"
                            onClick={() => dispatch({ type: 'TOGGLE_TASK', taskId: task.id })}
                            className="shrink-0 text-[11px] h-7 px-2.5"
                          >
                            Mark Complete
                          </Button>
                        )
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
