'use client';

import React, { useState } from 'react';
import { X, Tag, BookOpen, CheckCircle2, Edit3, ExternalLink } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { Chapter, TopicId } from '@/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const PDF_FILES: Record<string, string> = {
  entry:        '/materials/Learning_Resources_FKE_E.pdf',
  intermediate: '/materials/Learning_Resources_FKE_I.pdf',
};

interface Props {
  chapter: Chapter;
  topicId: TopicId;
  onClose: () => void;
}

export function ChapterReaderModal({ chapter, topicId, onClose }: Props) {
  const { state, dispatch } = useAppState();
  const progress = (state.chapterProgress[topicId] || []).find(p => p.chapterId === chapter.id);
  const completed = progress?.completed ?? false;

  const note = state.chapterNotes.find(n => n.chapterId === chapter.id && n.topicId === topicId);
  const [noteText, setNoteText] = useState(note?.content ?? '');
  const [editingNote, setEditingNote] = useState(false);

  const pdfBase = PDF_FILES[topicId] ?? PDF_FILES.entry;
  const pdfPageUrl = `${pdfBase}#page=${chapter.pageStart}`;

  function saveNote() {
    dispatch({
      type: 'SAVE_CHAPTER_NOTE',
      note: {
        chapterId: chapter.id,
        topicId,
        content: noteText,
        updatedAt: new Date().toISOString(),
      },
    });
    setEditingNote(false);
  }

  function toggleComplete() {
    dispatch({ type: 'TOGGLE_CHAPTER', level: topicId, chapterId: chapter.id });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-3xl rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-slate-100 gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-100 text-sky-600 shrink-0 mt-0.5">
              <BookOpen size={16} />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-slate-900 leading-tight">{chapter.title}</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Pages {chapter.pageStart}–{chapter.pageEnd} · ~{chapter.estimatedMinutes} min
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={pdfBase}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-700 hover:bg-sky-100 transition-colors"
            >
              <ExternalLink size={12} />
              Open Full PDF
            </a>
            <button onClick={onClose} className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-slate-100 text-slate-400">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="border-b border-slate-100 bg-slate-50">
          <iframe
            src={pdfPageUrl}
            title={`${chapter.title} — PDF`}
            className="w-full"
            style={{ height: 500 }}
          />
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Status */}
          <div className={cn(
            'flex items-center gap-2 rounded-xl px-4 py-3 border',
            completed
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
              : 'bg-slate-50 border-slate-200 text-slate-600'
          )}>
            <CheckCircle2 size={15} className={completed ? 'text-emerald-500' : 'text-slate-300'} />
            <span className="text-sm font-medium">
              {completed ? 'Chapter marked as complete' : 'Not yet completed'}
            </span>
          </div>

          {/* Topics */}
          {chapter.topics.length > 0 && (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">Topics Covered</p>
              <ul className="space-y-1.5">
                {chapter.topics.map((topic, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" />
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Key terms */}
          {chapter.keyTerms.length > 0 && (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">Key Terms</p>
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

          {/* Study notes */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Study Notes</p>
              {!editingNote && (
                <button
                  onClick={() => setEditingNote(true)}
                  className="flex items-center gap-1 text-[11px] text-sky-600 hover:underline"
                >
                  <Edit3 size={10} /> {noteText ? 'Edit' : 'Add notes'}
                </button>
              )}
            </div>
            {editingNote ? (
              <div className="space-y-2">
                <textarea
                  autoFocus
                  value={noteText}
                  onChange={e => setNoteText(e.target.value)}
                  placeholder="Write your study notes here..."
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none min-h-[100px]"
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={saveNote} className="flex-1">Save Notes</Button>
                  <Button size="sm" variant="outline" onClick={() => { setNoteText(note?.content ?? ''); setEditingNote(false); }} className="flex-1">Cancel</Button>
                </div>
              </div>
            ) : noteText ? (
              <div className="rounded-xl bg-yellow-50 border border-yellow-100 p-3 text-sm text-slate-700 whitespace-pre-wrap">
                {noteText}
              </div>
            ) : (
              <p className="text-sm text-slate-400 italic">No notes yet — click 'Add notes' to start.</p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-slate-100">
          <Button
            onClick={toggleComplete}
            variant={completed ? 'outline' : 'success'}
            className="w-full"
            size="lg"
          >
            <CheckCircle2 size={16} />
            {completed ? 'Mark as Incomplete' : 'Mark Chapter Complete'}
          </Button>
        </div>
      </div>
    </div>
  );
}
