'use client';

import React, { useState } from 'react';
import { CheckCircle2, Circle, ChevronDown, ChevronRight, Clock, Tag, BookOpen } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { Syllabus, Chapter } from '@/types';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import dynamic from 'next/dynamic';

const ChapterReader = dynamic(
  () => import('@/components/reader/ChapterReader').then(m => m.ChapterReader),
  { ssr: false, loading: () => null }
);

interface Props { syllabus: Syllabus }

function ChapterCard({ chapter, topicId, syllabus, completed, onToggle }: {
  chapter: Chapter;
  topicId: string;
  syllabus: Syllabus;
  completed: boolean;
  onToggle: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [showReader, setShowReader] = useState(false);

  return (
    <>
      <Card className={cn('transition-all', completed && 'border-emerald-200 bg-emerald-50/40')}>
        <CardHeader className="p-4">
          <div className="flex items-start gap-3">
            <button onClick={onToggle} className="mt-0.5 shrink-0">
              {completed
                ? <CheckCircle2 size={20} className="text-emerald-500" />
                : <Circle size={20} className="text-slate-300 hover:text-slate-500 transition-colors" />}
            </button>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <button
                  onClick={() => setShowReader(true)}
                  className={cn(
                    'text-sm font-medium text-left hover:text-sky-700 transition-colors',
                    completed ? 'line-through text-slate-400' : 'text-slate-900'
                  )}
                >
                  {chapter.title}
                </button>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Badge variant="secondary" className="text-[10px]">
                    pp. {chapter.pageStart}–{chapter.pageEnd}
                  </Badge>
                  <Badge variant={completed ? 'success' : 'outline'} className="text-[10px]">
                    {completed ? 'Done' : `~${chapter.estimatedMinutes}min`}
                  </Badge>
                </div>
              </div>
            </div>
            <button
              onClick={() => setExpanded(e => !e)}
              className="shrink-0 text-slate-400 hover:text-slate-700 transition-colors"
            >
              {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </button>
          </div>
        </CardHeader>

        {expanded && (
          <CardContent className="pt-0 pl-11">
            <div className="space-y-3">
              {chapter.topics.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Topics Covered</p>
                  <ul className="space-y-1">
                    {chapter.topics.map((topic, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {chapter.keyTerms.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Key Terms</p>
                  <div className="flex flex-wrap gap-1.5">
                    {chapter.keyTerms.map(term => (
                      <span key={term} className="inline-flex items-center gap-1 rounded-full bg-sky-50 border border-sky-100 px-2 py-0.5 text-[11px] text-sky-700">
                        <Tag size={9} />
                        {term}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <button
                onClick={() => setShowReader(true)}
                className="text-xs text-sky-600 hover:underline"
              >
                Open chapter reader →
              </button>
            </div>
          </CardContent>
        )}
      </Card>

      {showReader && (
        <ChapterReader
          chapter={chapter}
          topicId={topicId}
          syllabus={syllabus}
          onClose={() => setShowReader(false)}
        />
      )}
    </>
  );
}

export function StudyContent({ syllabus }: Props) {
  const { state, dispatch } = useAppState();
  const { activeLevel } = state;
  const progress = state.chapterProgress[activeLevel] || [];

  const completedIds = new Set(progress.filter(p => p.completed).map(p => p.chapterId));
  const completedCount = completedIds.size;
  const totalChapters = syllabus.chapters.length;
  const progressPct = Math.round((completedCount / totalChapters) * 100);

  const totalMinutes = syllabus.chapters.reduce((sum, c) => sum + c.estimatedMinutes, 0);
  const doneMinutes  = syllabus.chapters.filter(c => completedIds.has(c.id)).reduce((sum, c) => sum + c.estimatedMinutes, 0);

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-100 text-sky-600">
              <BookOpen size={20} />
            </div>
            <div>
              <CardTitle>{syllabus.title}</CardTitle>
              <CardDescription>{syllabus.totalPages} pages · {syllabus.estimatedHours}h estimated</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Progress</span>
              <span className="font-semibold text-slate-900">{completedCount}/{totalChapters} chapters</span>
            </div>
            <Progress value={progressPct} className="h-2.5" />
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1"><Clock size={11} /> {doneMinutes}min done</span>
              <span>{totalMinutes - doneMinutes}min remaining</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-700">Chapters & Modules</h2>
          <button
            onClick={() => {
              syllabus.chapters.forEach(c => {
                if (!completedIds.has(c.id)) dispatch({ type: 'TOGGLE_CHAPTER', level: activeLevel, chapterId: c.id });
              });
            }}
            className="text-xs text-sky-600 hover:underline"
          >
            Mark all done
          </button>
        </div>
        <div className="space-y-2.5">
          {syllabus.chapters.map(chapter => (
            <ChapterCard
              key={chapter.id}
              chapter={chapter}
              topicId={activeLevel}
              syllabus={syllabus}
              completed={completedIds.has(chapter.id)}
              onToggle={() => dispatch({ type: 'TOGGLE_CHAPTER', level: activeLevel, chapterId: chapter.id })}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
