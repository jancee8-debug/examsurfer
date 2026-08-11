'use client';

import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { Topic, Syllabus, Question } from '@/types';
import { TOPIC_COLORS, getTopicColorClasses } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Props {
  onClose: () => void;
}

interface ChapterDraft {
  title: string;
  topics: string;
  pages: string;
  minutes: string;
}

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

export function CreateTopicModal({ onClose }: Props) {
  const { dispatch } = useAppState();
  const [name, setName]       = useState('');
  const [color, setColor]     = useState('emerald');
  const [chapters, setChapters] = useState<ChapterDraft[]>([
    { title: '', topics: '', pages: '1-30', minutes: '60' },
  ]);
  const [step, setStep] = useState<'info' | 'chapters'>('info');

  function addChapter() {
    setChapters(prev => [...prev, { title: '', topics: '', pages: '', minutes: '60' }]);
  }

  function removeChapter(i: number) {
    setChapters(prev => prev.filter((_, idx) => idx !== i));
  }

  function updateChapter(i: number, field: keyof ChapterDraft, value: string) {
    setChapters(prev => prev.map((c, idx) => idx === i ? { ...c, [field]: value } : c));
  }

  function handleCreate() {
    if (!name.trim()) return;

    const builtChapters = chapters
      .filter(c => c.title.trim())
      .map((c, i) => {
        const [ps, pe] = c.pages.split('-').map(Number);
        return {
          id: `ch-${generateId()}`,
          title: c.title.trim(),
          topics: c.topics.split(',').map(t => t.trim()).filter(Boolean),
          keyTerms: [],
          pageStart: ps || (i * 30 + 1),
          pageEnd: pe || ((i + 1) * 30),
          estimatedMinutes: parseInt(c.minutes) || 60,
        };
      });

    const totalPages = builtChapters.reduce((s, c) => Math.max(s, c.pageEnd), 0);
    const totalMinutes = builtChapters.reduce((s, c) => s + c.estimatedMinutes, 0);

    const syllabus: Syllabus = {
      level: name.toLowerCase().replace(/\s+/g, '-') + '-' + generateId(),
      title: name.trim(),
      totalPages,
      estimatedHours: Math.round(totalMinutes / 60),
      chapters: builtChapters,
    };

    const topic: Topic = {
      id: syllabus.level,
      name: name.trim(),
      color,
      isBuiltIn: false,
      createdAt: new Date().toISOString(),
      syllabus,
      questions: [] as Question[],
    };

    dispatch({ type: 'ADD_TOPIC', topic });
    dispatch({ type: 'SET_LEVEL', level: topic.id });
    onClose();
  }

  const canProceed = name.trim().length > 0;
  const canCreate  = chapters.some(c => c.title.trim());

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Create Study Topic</h2>
            <p className="text-xs text-slate-400 mt-0.5">Step {step === 'info' ? '1' : '2'} of 2</p>
          </div>
          <button onClick={onClose} className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-slate-100 text-slate-400">
            <X size={16} />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
          {step === 'info' ? (
            <>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700">Topic Name</label>
                <input
                  autoFocus
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Derivatives & Risk Management"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-700">Colour</label>
                <div className="flex gap-2 flex-wrap">
                  {TOPIC_COLORS.map(c => {
                    const cl = getTopicColorClasses(c);
                    return (
                      <button
                        key={c}
                        onClick={() => setColor(c)}
                        className={cn(
                          'h-8 w-8 rounded-full transition-all',
                          cl.dot,
                          color === c ? 'ring-2 ring-offset-2 ring-slate-400 scale-110' : 'hover:scale-105'
                        )}
                        title={c}
                      />
                    );
                  })}
                </div>
              </div>

              <div className={cn('rounded-lg p-4 border', getTopicColorClasses(color).border, getTopicColorClasses(color).bg)}>
                <p className={cn('text-sm font-semibold', getTopicColorClasses(color).text)}>Preview</p>
                <p className="text-xs text-slate-500 mt-0.5">{name || 'My Study Topic'}</p>
              </div>
            </>
          ) : (
            <>
              <p className="text-xs text-slate-500">Add chapters to your syllabus. Each chapter gets reading tasks in your schedule.</p>

              <div className="space-y-3">
                {chapters.map((ch, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-600">Chapter {i + 1}</span>
                      {chapters.length > 1 && (
                        <button onClick={() => removeChapter(i)} className="text-slate-300 hover:text-red-500 transition-colors">
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      placeholder="Chapter title"
                      value={ch.title}
                      onChange={e => updateChapter(i, 'title', e.target.value)}
                      className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    />
                    <input
                      type="text"
                      placeholder="Topics (comma-separated)"
                      value={ch.topics}
                      onChange={e => updateChapter(i, 'topics', e.target.value)}
                      className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Pages e.g. 1-30"
                        value={ch.pages}
                        onChange={e => updateChapter(i, 'pages', e.target.value)}
                        className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
                      />
                      <input
                        type="number"
                        placeholder="Est. minutes"
                        value={ch.minutes}
                        onChange={e => updateChapter(i, 'minutes', e.target.value)}
                        className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={addChapter}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-slate-200 py-2.5 text-xs text-slate-500 hover:border-sky-300 hover:text-sky-600 transition-colors"
              >
                <Plus size={13} /> Add Chapter
              </button>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-5 border-t border-slate-100">
          {step === 'info' ? (
            <>
              <Button variant="outline" size="sm" onClick={onClose} className="flex-1">Cancel</Button>
              <Button size="sm" onClick={() => setStep('chapters')} disabled={!canProceed} className="flex-1">
                Next: Add Chapters
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" size="sm" onClick={() => setStep('info')} className="flex-1">Back</Button>
              <Button size="sm" onClick={handleCreate} disabled={!canCreate} className="flex-1">
                Create Topic
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
