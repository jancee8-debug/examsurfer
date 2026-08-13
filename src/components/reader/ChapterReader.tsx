'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import {
  X, ChevronRight, ChevronDown, CheckCircle2, Tag, Edit3,
  ZoomIn, ZoomOut, Maximize2, Minimize2, BookOpen, Hash, FileText,
  AlignLeft, Timer,
} from 'lucide-react';
import { useAppState } from '@/lib/context';
import { Chapter, Syllabus, TopicId } from '@/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

const PDF_FILES: Record<string, string> = {
  entry:        '/materials/Learning_Resources_FKE_E.pdf',
  intermediate: '/materials/Learning_Resources_FKE_I.pdf',
};

interface Props {
  chapter: Chapter;
  topicId: TopicId;
  syllabus: Syllabus;
  onClose: () => void;
}

type SidebarTab = 'toc' | 'terms' | 'notes';

interface TocEntry {
  chapterId: string;
  title: string;
  page: number;
  topics: { label: string; page: number }[];
}

function buildToc(syllabus: Syllabus): TocEntry[] {
  return syllabus.chapters.map(ch => ({
    chapterId: ch.id,
    title: ch.title,
    page: ch.pageStart,
    topics: ch.topics.map((t, i) => ({
      label: t,
      page: ch.pageStart + Math.round((i / Math.max(ch.topics.length, 1)) * (ch.pageEnd - ch.pageStart)),
    })),
  }));
}

export function ChapterReader({ chapter, topicId, syllabus, onClose }: Props) {
  const { state, dispatch } = useAppState();

  const pdfUrl     = PDF_FILES[topicId] ?? PDF_FILES.entry;
  const totalPages = syllabus.totalPages;

  const [numPages,    setNumPages]    = useState(0);
  const [currentPage, setCurrentPage] = useState(chapter.pageStart);
  const [zoom,        setZoom]        = useState(1.0);
  const [fullscreen,  setFullscreen]  = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab,   setActiveTab]   = useState<SidebarTab>('toc');
  const [expandedToc, setExpandedToc] = useState<Set<string>>(new Set([chapter.id]));
  const [elapsedSec,  setElapsedSec]  = useState(0);
  const [jumpInput,   setJumpInput]   = useState('');

  const progress    = state.chapterProgress[topicId] || [];
  const completed   = progress.find(p => p.chapterId === chapter.id)?.completed ?? false;
  const note        = state.chapterNotes.find(n => n.chapterId === chapter.id && n.topicId === topicId);
  const [noteText,    setNoteText]    = useState(note?.content ?? '');
  const [editingNote, setEditingNote] = useState(false);

  const canvasRef   = useRef<HTMLDivElement>(null);
  const pageRefs    = useRef<Map<number, HTMLDivElement>>(new Map());
  const timerRef    = useRef<ReturnType<typeof setInterval> | null>(null);

  const toc = buildToc(syllabus);

  // reading timer
  useEffect(() => {
    timerRef.current = setInterval(() => setElapsedSec(s => s + 1), 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const readPct = numPages
    ? Math.round(((currentPage - chapter.pageStart) / Math.max(chapter.pageEnd - chapter.pageStart, 1)) * 100)
    : 0;

  const clampedPct = Math.min(100, Math.max(0, readPct));

  // auto-complete when reaching chapter end
  useEffect(() => {
    if (currentPage >= chapter.pageEnd && !completed && numPages > 0) {
      dispatch({ type: 'TOGGLE_CHAPTER', level: topicId, chapterId: chapter.id });
    }
  }, [currentPage, chapter.pageEnd, completed, dispatch, topicId, chapter.id, numPages]);

  // track current visible page via IntersectionObserver
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const pageNum = Number((visible[0].target as HTMLElement).dataset.page);
          if (!isNaN(pageNum)) setCurrentPage(pageNum);
        }
      },
      { root: canvasRef.current, threshold: 0.4 }
    );
    pageRefs.current.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [numPages]);

  const scrollToPage = useCallback((page: number) => {
    const el = pageRefs.current.get(page);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  function toggleTocEntry(id: string) {
    setExpandedToc(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function handleJump(e: React.FormEvent) {
    e.preventDefault();
    const n = parseInt(jumpInput, 10);
    if (!isNaN(n) && n >= 1 && n <= totalPages) {
      scrollToPage(n);
      setJumpInput('');
    }
  }

  function saveNote() {
    dispatch({
      type: 'SAVE_CHAPTER_NOTE',
      note: { chapterId: chapter.id, topicId, content: noteText, updatedAt: new Date().toISOString() },
    });
    setEditingNote(false);
  }

  const minutes = Math.floor(elapsedSec / 60);
  const seconds = String(elapsedSec % 60).padStart(2, '0');

  return (
    <div className={cn(
      'fixed inset-0 z-50 flex flex-col bg-slate-100',
      fullscreen && 'z-[100]'
    )}>
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-3">
        <button
          onClick={() => setSidebarOpen(o => !o)}
          className="flex h-7 w-7 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"
          title="Toggle sidebar"
        >
          <AlignLeft size={16} />
        </button>

        <div className="mx-1 h-5 w-px bg-slate-200" />

        <button onClick={onClose} className="flex h-7 w-7 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100">
          <X size={16} />
        </button>

        <p className="flex-1 truncate text-sm font-medium text-slate-800 mx-2">{chapter.title}</p>

        {/* page / progress */}
        <span className="hidden sm:block text-xs text-slate-500 shrink-0">
          p.{currentPage} / {totalPages} · {clampedPct}%
        </span>

        {/* jump to page */}
        <form onSubmit={handleJump} className="hidden sm:flex items-center gap-1">
          <input
            type="number"
            min={1}
            max={totalPages}
            value={jumpInput}
            onChange={e => setJumpInput(e.target.value)}
            placeholder="Go to p."
            className="w-20 rounded border border-slate-200 px-2 py-0.5 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-400"
          />
        </form>

        <div className="mx-1 h-5 w-px bg-slate-200 hidden sm:block" />

        {/* zoom */}
        <div className="hidden sm:flex items-center gap-0.5">
          <button onClick={() => setZoom(z => Math.max(0.5, z - 0.1))} className="flex h-6 w-6 items-center justify-center rounded text-slate-500 hover:bg-slate-100">
            <ZoomOut size={13} />
          </button>
          <span className="w-10 text-center text-xs text-slate-600">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom(z => Math.min(2.5, z + 0.1))} className="flex h-6 w-6 items-center justify-center rounded text-slate-500 hover:bg-slate-100">
            <ZoomIn size={13} />
          </button>
          <button onClick={() => setZoom(1)} className="ml-1 text-xs text-slate-400 hover:text-sky-600">Fit</button>
        </div>

        <div className="mx-1 h-5 w-px bg-slate-200 hidden sm:block" />

        {/* timer */}
        <span className="hidden sm:flex items-center gap-1 text-xs text-slate-500 shrink-0">
          <Timer size={12} /> {minutes}:{seconds}
        </span>

        {/* fullscreen */}
        <button
          onClick={() => setFullscreen(f => !f)}
          className="ml-1 flex h-7 w-7 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"
        >
          {fullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>

        {/* mark complete */}
        <Button
          size="sm"
          variant={completed ? 'outline' : 'success'}
          className="ml-1 shrink-0 text-xs h-7 px-2.5"
          onClick={() => dispatch({ type: 'TOGGLE_CHAPTER', level: topicId, chapterId: chapter.id })}
        >
          <CheckCircle2 size={12} />
          {completed ? 'Done' : 'Mark Done'}
        </Button>
      </div>

      {/* ── Body ─────────────────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Sidebar */}
        {sidebarOpen && (
          <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white overflow-hidden">
            {/* Tab bar */}
            <div className="flex border-b border-slate-100">
              {([
                { id: 'toc',   icon: <BookOpen size={13} />,  label: 'Contents' },
                { id: 'terms', icon: <Hash size={13} />,      label: 'Terms' },
                { id: 'notes', icon: <FileText size={13} />,  label: 'Notes' },
              ] as { id: SidebarTab; icon: React.ReactNode; label: string }[]).map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-medium transition-colors',
                    activeTab === tab.id
                      ? 'border-b-2 border-sky-500 text-sky-600'
                      : 'text-slate-400 hover:text-slate-700'
                  )}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="flex-1 overflow-y-auto">
              {activeTab === 'toc' && (
                <div className="py-2">
                  {toc.map(entry => {
                    const chCompleted = (state.chapterProgress[topicId] || []).find(p => p.chapterId === entry.chapterId)?.completed;
                    const isActive    = entry.page <= currentPage && (toc.find(e => e.page > entry.page)?.page ?? Infinity) > currentPage;
                    const isExpanded  = expandedToc.has(entry.chapterId);
                    return (
                      <div key={entry.chapterId}>
                        <div
                          className={cn(
                            'flex items-center gap-1.5 px-3 py-1.5 cursor-pointer hover:bg-slate-50 transition-colors',
                            isActive && 'bg-sky-50'
                          )}
                        >
                          <button
                            onClick={() => toggleTocEntry(entry.chapterId)}
                            className="shrink-0 text-slate-400"
                          >
                            {entry.topics.length > 0
                              ? (isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />)
                              : <span className="w-3" />}
                          </button>
                          <button
                            onClick={() => scrollToPage(entry.page)}
                            className="flex-1 text-left"
                          >
                            <span className={cn(
                              'text-xs leading-snug line-clamp-2',
                              isActive ? 'font-semibold text-sky-700' : 'text-slate-700',
                              chCompleted && 'line-through text-slate-400'
                            )}>
                              {entry.title}
                            </span>
                            <span className="text-[10px] text-slate-400">p.{entry.page}</span>
                          </button>
                          {chCompleted && <CheckCircle2 size={11} className="text-emerald-400 shrink-0" />}
                        </div>
                        {isExpanded && entry.topics.map((t, i) => {
                          const topicActive = t.page <= currentPage && (entry.topics[i + 1]?.page ?? entry.page + (syllabus.chapters.find(c => c.id === entry.chapterId)?.pageEnd ?? 0)) > currentPage;
                          return (
                            <button
                              key={i}
                              onClick={() => scrollToPage(t.page)}
                              className={cn(
                                'flex w-full items-start gap-2 pl-8 pr-3 py-1 text-left hover:bg-slate-50 transition-colors',
                                topicActive && 'bg-sky-50/60'
                              )}
                            >
                              <span className="mt-1.5 h-1 w-1 rounded-full bg-slate-300 shrink-0" />
                              <span className={cn(
                                'text-[11px] leading-snug line-clamp-2',
                                topicActive ? 'font-medium text-sky-600' : 'text-slate-500'
                              )}>
                                {t.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'terms' && (
                <div className="p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">Key Terms</p>
                  {chapter.keyTerms.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No key terms for this chapter.</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {chapter.keyTerms.map(term => (
                        <span key={term} className="inline-flex items-center gap-1 rounded-full bg-sky-50 border border-sky-100 px-2 py-0.5 text-[11px] text-sky-700">
                          <Tag size={9} />
                          {term}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'notes' && (
                <div className="p-3 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Study Notes</p>
                    {!editingNote && (
                      <button
                        onClick={() => setEditingNote(true)}
                        className="flex items-center gap-1 text-[11px] text-sky-600 hover:underline"
                      >
                        <Edit3 size={10} /> {noteText ? 'Edit' : 'Add'}
                      </button>
                    )}
                  </div>
                  {editingNote ? (
                    <div className="space-y-2">
                      <textarea
                        autoFocus
                        value={noteText}
                        onChange={e => setNoteText(e.target.value)}
                        placeholder="Write your study notes..."
                        className="w-full rounded-lg border border-slate-200 p-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 resize-none min-h-[120px]"
                      />
                      <div className="flex gap-1.5">
                        <Button size="sm" onClick={saveNote} className="flex-1 text-xs h-7">Save</Button>
                        <Button size="sm" variant="outline" onClick={() => { setNoteText(note?.content ?? ''); setEditingNote(false); }} className="flex-1 text-xs h-7">Cancel</Button>
                      </div>
                    </div>
                  ) : noteText ? (
                    <div className="rounded-lg bg-yellow-50 border border-yellow-100 p-2 text-xs text-slate-700 whitespace-pre-wrap">
                      {noteText}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 italic">No notes yet.</p>
                  )}
                </div>
              )}
            </div>

            {/* sidebar footer: chapter progress */}
            <div className="border-t border-slate-100 p-3">
              <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                <span>Chapter progress</span>
                <span>{clampedPct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-sky-500 rounded-full transition-all" style={{ width: `${clampedPct}%` }} />
              </div>
            </div>
          </aside>
        )}

        {/* PDF Canvas */}
        <div
          ref={canvasRef}
          className="flex-1 overflow-y-auto bg-slate-200 px-4 py-4"
        >
          <Document
            file={pdfUrl}
            onLoadSuccess={({ numPages: n }) => setNumPages(n)}
            loading={
              <div className="flex h-full items-center justify-center text-slate-500 text-sm">
                Loading PDF…
              </div>
            }
            error={
              <div className="flex h-full items-center justify-center text-red-500 text-sm">
                Failed to load PDF.
              </div>
            }
          >
            {Array.from({ length: numPages }, (_, i) => i + 1).map(pageNum => (
              <div
                key={pageNum}
                data-page={pageNum}
                ref={el => {
                  if (el) pageRefs.current.set(pageNum, el);
                  else pageRefs.current.delete(pageNum);
                }}
                className="mx-auto mb-3 shadow-md"
                style={{ width: 'fit-content' }}
              >
                <Page
                  pageNumber={pageNum}
                  scale={zoom}
                  renderTextLayer
                  renderAnnotationLayer
                />
              </div>
            ))}
          </Document>

          {/* initial scroll to chapter start */}
          {numPages > 0 && (
            <ScrollOnLoad page={chapter.pageStart} scrollToPage={scrollToPage} />
          )}
        </div>
      </div>

      {/* bottom progress strip */}
      <div className="h-1 bg-slate-200 shrink-0">
        <div className="h-full bg-sky-500 transition-all" style={{ width: `${clampedPct}%` }} />
      </div>
    </div>
  );
}

function ScrollOnLoad({ page, scrollToPage }: { page: number; scrollToPage: (p: number) => void }) {
  const done = useRef(false);
  useEffect(() => {
    if (!done.current) {
      done.current = true;
      setTimeout(() => scrollToPage(page), 100);
    }
  }, [page, scrollToPage]);
  return null;
}
