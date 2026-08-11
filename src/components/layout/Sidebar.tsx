'use client';

import React, { useState } from 'react';
import { Waves, Flame, CalendarRange, LayoutDashboard, Plus, Trash2 } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { TopicId } from '@/types';
import { getTopicColorClasses } from '@/lib/store';
import { cn } from '@/lib/utils';
import { CreateTopicModal } from '../CreateTopicModal';
import { StreakModal } from '../StreakModal';

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const { state, dispatch } = useAppState();
  const { view, activeLevel, streak, topics } = state;
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showStreakModal, setShowStreakModal] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<TopicId | null>(null);

  function navigate(topicId: TopicId) {
    dispatch({ type: 'SET_LEVEL', level: topicId });
    onClose?.();
  }

  function goOverview() {
    dispatch({ type: 'SET_VIEW', view: 'overview' });
    onClose?.();
  }

  function goMasterCalendar() {
    dispatch({ type: 'SET_VIEW', view: 'master-calendar' });
    onClose?.();
  }

  function deleteTopic(id: TopicId) {
    dispatch({ type: 'DELETE_TOPIC', topicId: id });
    setConfirmDelete(null);
  }

  const isTopicActive = (id: TopicId) => view === 'topic' && activeLevel === id;

  return (
    <>
      <aside className="flex h-full flex-col bg-white border-r border-slate-200 w-64 shrink-0">
        {/* Brand */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-100">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-600 shrink-0">
            <Waves size={17} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-sm leading-tight text-slate-900">ExamSurfer</p>
            <p className="text-[11px] text-slate-400 leading-tight">Calm mind, high marks.</p>
          </div>
        </div>

        {/* Streak badge */}
        {streak > 0 && (
          <button
            onClick={() => setShowStreakModal(true)}
            className="mx-3 mt-3 flex items-center gap-2 rounded-lg bg-orange-50 border border-orange-100 px-3 py-2 text-orange-600 hover:bg-orange-100 transition-colors"
          >
            <Flame size={14} />
            <span className="text-xs font-semibold">{streak} day streak!</span>
          </button>
        )}

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {/* Overview */}
          <button
            onClick={goOverview}
            className={cn(
              'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              view === 'overview'
                ? 'bg-slate-100 text-slate-900'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            )}
          >
            <LayoutDashboard size={16} className={view === 'overview' ? 'text-slate-700' : 'text-slate-400'} />
            <span>Overview</span>
          </button>

          {/* Master Calendar */}
          <button
            onClick={goMasterCalendar}
            className={cn(
              'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              view === 'master-calendar'
                ? 'bg-slate-100 text-slate-900'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            )}
          >
            <CalendarRange size={16} className={view === 'master-calendar' ? 'text-slate-700' : 'text-slate-400'} />
            <span>Master Calendar</span>
          </button>

          <div className="pt-2 pb-1">
            <p className="px-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400">Study Topics</p>
          </div>

          {/* Dynamic topic list */}
          {topics.map(topic => {
            const colors = getTopicColorClasses(topic.color);
            const active = isTopicActive(topic.id);
            const isConfirming = confirmDelete === topic.id;

            return (
              <div key={topic.id} className="group relative">
                <button
                  onClick={() => navigate(topic.id)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors pr-8',
                    active ? cn(colors.active, 'text-white shadow-sm') : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  )}
                >
                  <span className={cn('h-2.5 w-2.5 rounded-full shrink-0', active ? 'bg-white/80' : colors.dot)} />
                  <div className="flex-1 text-left min-w-0">
                    <span className="block truncate leading-tight">{topic.name}</span>
                    <span className={cn('text-[10px]', active ? 'text-white/70' : 'text-slate-400')}>
                      {topic.syllabus?.chapters?.length ?? 0} chapters
                    </span>
                  </div>
                </button>

                {!topic.isBuiltIn && (
                  <button
                    onClick={() => setConfirmDelete(topic.id)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 flex h-6 w-6 items-center justify-center rounded text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
                    title="Delete topic"
                  >
                    <Trash2 size={12} />
                  </button>
                )}

                {isConfirming && (
                  <div className="absolute left-0 right-0 top-full z-50 rounded-lg border border-red-200 bg-white shadow-lg p-3 mt-1">
                    <p className="text-xs text-slate-700 mb-2">Delete <strong>{topic.name}</strong>? This cannot be undone.</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => deleteTopic(topic.id)}
                        className="flex-1 rounded-md bg-red-600 text-white text-xs py-1.5 font-medium hover:bg-red-700"
                      >Delete</button>
                      <button
                        onClick={() => setConfirmDelete(null)}
                        className="flex-1 rounded-md border border-slate-200 text-xs py-1.5 text-slate-600 hover:bg-slate-50"
                      >Cancel</button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Add topic */}
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-slate-50 hover:text-slate-900 border border-dashed border-slate-200 transition-colors mt-1"
          >
            <Plus size={14} className="shrink-0" />
            <span>Add Study Topic</span>
          </button>
        </nav>
      </aside>

      {showCreateModal && <CreateTopicModal onClose={() => setShowCreateModal(false)} />}
      {showStreakModal && <StreakModal onClose={() => setShowStreakModal(false)} />}
    </>
  );
}
