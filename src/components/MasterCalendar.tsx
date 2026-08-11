'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, BookOpen, RefreshCw, ClipboardList, Flag } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { StudyTask, TopicId } from '@/types';
import { getTopicColorClasses } from '@/lib/store';
import { getMonthDays, formatDate, isToday } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const TYPE_ICONS = {
  reading:       <BookOpen size={11} />,
  revision:      <RefreshCw size={11} />,
  mock_exam:     <ClipboardList size={11} />,
  exam_deadline: <Flag size={11} />,
};

export function MasterCalendar() {
  const { state, dispatch } = useAppState();
  const now = new Date();
  const [viewYear, setViewYear]   = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(formatDate(now));
  const [filterTopic, setFilterTopic] = useState<TopicId | 'all'>('all');

  const allTasks = filterTopic === 'all'
    ? state.studyTasks
    : state.studyTasks.filter(t => t.level === filterTopic);

  const tasksByDate: Record<string, StudyTask[]> = {};
  allTasks.forEach(t => {
    if (!tasksByDate[t.date]) tasksByDate[t.date] = [];
    tasksByDate[t.date].push(t);
  });

  const monthDays = getMonthDays(viewYear, viewMonth);
  const firstDayOfWeek = monthDays[0].getDay();

  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  }

  const selectedTasks = selectedDate ? (tasksByDate[selectedDate] || []) : [];
  const totalTasks     = state.studyTasks.length;
  const doneTasks      = state.studyTasks.filter(t => t.completed).length;

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total Tasks',   value: `${doneTasks}/${totalTasks}`, color: 'text-sky-600' },
          { label: 'Topics Active', value: `${state.topics.filter(t => (state.goalSettings[t.id] ?? null) !== null).length}`, color: 'text-violet-600' },
          { label: 'Streak',        value: `${state.streak}d`, color: 'text-orange-500' },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-3 text-center">
            <p className={cn('text-xl font-bold', color)}>{value}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Topic filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilterTopic('all')}
          className={cn(
            'rounded-full px-3 py-1 text-xs font-medium transition-colors',
            filterTopic === 'all'
              ? 'bg-slate-900 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          )}
        >All Topics</button>
        {state.topics.map(t => {
          const cl = getTopicColorClasses(t.color);
          const active = filterTopic === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setFilterTopic(t.id)}
              className={cn(
                'flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors',
                active ? cn(cl.active, 'text-white') : cn(cl.bg, cl.text, 'hover:opacity-80')
              )}
            >
              <span className={cn('h-1.5 w-1.5 rounded-full', active ? 'bg-white/80' : cl.dot)} />
              {t.name}
            </button>
          );
        })}
      </div>

      {/* Calendar */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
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

        <div className="grid grid-cols-7 border-b border-slate-100">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="py-2 text-center text-[10px] font-semibold text-slate-400">{d}</div>
          ))}
        </div>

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
                  {dayTasks.slice(0, 4).map(t => {
                    const topic = state.topics.find(tp => tp.id === t.level);
                    const cl = getTopicColorClasses(topic?.color ?? 'sky');
                    return (
                      <span
                        key={t.id}
                        className={cn('h-1.5 w-1.5 rounded-full', t.completed ? 'bg-emerald-400' : cl.dot)}
                      />
                    );
                  })}
                  {dayTasks.length > 4 && <span className="text-[8px] text-slate-400">+{dayTasks.length - 4}</span>}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected day */}
      {selectedDate && (
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">
            {new Date(selectedDate + 'T00:00:00').toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' })}
          </h3>
          {selectedTasks.length === 0 ? (
            <p className="text-sm text-slate-400">No tasks scheduled for this day.</p>
          ) : (
            <div className="space-y-2.5">
              {selectedTasks.map(task => {
                const topic = state.topics.find(t => t.id === task.level);
                const cl = getTopicColorClasses(topic?.color ?? 'sky');
                const isDeadline = task.type === 'exam_deadline';

                return (
                  <div
                    key={task.id}
                    className={cn(
                      'rounded-xl border p-3',
                      task.completed ? 'border-emerald-200 bg-emerald-50' : cn(cl.border, cl.bg)
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        'mt-0.5 flex h-6 w-6 items-center justify-center rounded-md shrink-0',
                        task.completed ? 'bg-emerald-100 text-emerald-600' : cn(cl.bg, cl.text)
                      )}>
                        {task.completed ? <CheckCircle2 size={13} /> : TYPE_ICONS[task.type]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <p className={cn('text-sm font-semibold leading-snug', task.completed ? 'line-through text-slate-400' : 'text-slate-800')}>
                            {task.title}
                          </p>
                          {topic && (
                            <span className={cn('text-[9px] px-1.5 py-0.5 rounded-full font-medium', cl.badge)}>
                              {topic.name}
                            </span>
                          )}
                        </div>
                        {task.detail && !task.completed && (
                          <p className="text-xs text-slate-500">{task.detail}</p>
                        )}
                        {task.estimatedMinutes > 0 && (
                          <p className={cn('mt-1 text-[11px]', task.completed ? 'text-emerald-500' : 'text-slate-400')}>
                            {task.completed ? '✓ Completed' : `~${task.estimatedMinutes} min`}
                          </p>
                        )}
                      </div>
                      {!isDeadline && (
                        task.completed ? (
                          <button
                            onClick={() => dispatch({ type: 'TOGGLE_TASK', taskId: task.id })}
                            className="shrink-0 text-[11px] text-slate-400 hover:text-slate-600 underline mt-0.5"
                          >Undo</button>
                        ) : (
                          <Button
                            size="sm"
                            variant="success"
                            onClick={() => dispatch({ type: 'TOGGLE_TASK', taskId: task.id })}
                            className="shrink-0 text-[11px] h-7 px-2.5"
                          >Mark Complete</Button>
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
