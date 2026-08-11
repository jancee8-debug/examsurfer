'use client';

import React, { useState, useCallback } from 'react';
import { CheckCircle2, XCircle, ChevronRight, RotateCcw, Trophy, AlertTriangle, Clock } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { Question, TopicId, TestAttempt } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface Props { questions: Question[]; level: TopicId }

type Phase = 'setup' | 'active' | 'review';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function shuffleQuestion(q: Question): Question {
  const shuffledIndices = shuffle(q.options.map((_, i) => i));
  return {
    ...q,
    options: shuffledIndices.map(i => q.options[i]),
    correct: shuffledIndices.indexOf(q.correct),
  };
}

export function MockTest({ questions, level }: Props) {
  const { state, dispatch } = useAppState();
  const [phase, setPhase]               = useState<Phase>('setup');
  const [testSize, setTestSize]         = useState(20);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx]     = useState(0);
  const [answers, setAnswers]           = useState<Record<number, number>>({});
  const [startTime, setStartTime]       = useState(0);

  const SIZES = [10, 20, 50].filter(s => s <= questions.length);

  const startTest = useCallback(() => {
    const picked = shuffle(questions).slice(0, testSize).map(shuffleQuestion);
    setActiveQuestions(picked);
    setCurrentIdx(0);
    setAnswers({});
    setStartTime(Date.now());
    setPhase('active');
  }, [questions, testSize]);

  function handleAnswer(optionIdx: number) {
    if (answers[currentIdx] !== undefined) return;
    setAnswers(prev => ({ ...prev, [currentIdx]: optionIdx }));
  }

  function handleNext() {
    if (currentIdx < activeQuestions.length - 1) {
      setCurrentIdx(i => i + 1);
    } else {
      finishTest();
    }
  }

  function finishTest() {
    const score  = activeQuestions.filter((q, i) => answers[i] === q.correct).length;
    const passed = (score / activeQuestions.length) * 100 >= 80;
    const attempt: TestAttempt = {
      id: `${level}-${Date.now()}`,
      level,
      date: new Date().toISOString(),
      score,
      total: activeQuestions.length,
      passed,
      answers: Object.fromEntries(
        Object.entries(answers).map(([k, v]) => [activeQuestions[Number(k)].id, v])
      ),
      questions: activeQuestions.map(q => q.id),
    };
    dispatch({ type: 'ADD_ATTEMPT', attempt });
    setPhase('review');
  }

  const current      = activeQuestions[currentIdx];
  const selectedAnswer = answers[currentIdx];
  const isAnswered   = selectedAnswer !== undefined;
  const isCorrect    = isAnswered && selectedAnswer === current?.correct;
  const elapsed      = Math.round((Date.now() - startTime) / 1000);

  // ── SETUP ────────────────────────────────────────────────────────────────────
  if (phase === 'setup') {
    const prevAttempts = state.testAttempts.filter(a => a.level === level);
    const bestScore = prevAttempts.length > 0
      ? Math.max(...prevAttempts.map(a => Math.round((a.score / a.total) * 100)))
      : null;

    return (
      <div className="space-y-5 max-w-xl mx-auto">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                <Trophy size={20} />
              </div>
              <div>
                <CardTitle>Mock Test</CardTitle>
                <p className="text-sm text-slate-500 mt-0.5">{questions.length} questions available · Pass mark: 80%</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            {bestScore !== null && (
              <div className={cn(
                'flex items-center gap-2 rounded-lg px-4 py-3 text-sm',
                bestScore >= 80 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
              )}>
                {bestScore >= 80 ? <Trophy size={15} /> : <AlertTriangle size={15} />}
                Best score: {bestScore}% · {prevAttempts.length} attempt{prevAttempts.length !== 1 ? 's' : ''}
              </div>
            )}

            <div>
              <p className="text-xs font-medium text-slate-700 mb-2">Number of Questions</p>
              <div className="flex gap-2">
                {SIZES.map(s => (
                  <button
                    key={s}
                    onClick={() => setTestSize(s)}
                    className={cn(
                      'flex-1 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors',
                      testSize === s
                        ? 'border-sky-600 bg-sky-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50'
                    )}
                  >
                    {s} Qs
                    <span className="block text-[10px] font-normal opacity-70">~{Math.round(s * 1.5)} min</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-slate-50 border border-slate-100 p-3 text-xs text-slate-600 space-y-1">
              <p className="font-medium text-slate-700">How it works</p>
              <p>• Questions and options are randomised on every run</p>
              <p>• Detailed explanations shown after each answer</p>
              <p>• Score history saved automatically to Analytics</p>
            </div>

            <Button onClick={startTest} className="w-full" size="lg">
              Start Test
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ── ACTIVE TEST ──────────────────────────────────────────────────────────────
  if (phase === 'active' && current) {
    const progress = ((currentIdx + (isAnswered ? 1 : 0)) / activeQuestions.length) * 100;

    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Question {currentIdx + 1} of {activeQuestions.length}</span>
            <span className="flex items-center gap-1">
              <Clock size={11} /> {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, '0')}
            </span>
          </div>
          <Progress value={progress} className="h-1.5" />
        </div>

        <Badge
          variant={current.difficulty === 'easy' ? 'success' : current.difficulty === 'medium' ? 'warning' : 'destructive'}
          className="text-[10px]"
        >
          {current.difficulty}
        </Badge>

        <Card>
          <CardContent className="pt-5">
            <p className="text-base font-medium text-slate-900 leading-relaxed">{current.question}</p>
          </CardContent>
        </Card>

        <div className="space-y-2">
          {current.options.map((option, idx) => {
            const isSelected   = selectedAnswer === idx;
            const isCorrectOpt = idx === current.correct;
            let style = 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50';
            if (isAnswered) {
              if (isCorrectOpt)    style = 'border-emerald-400 bg-emerald-50 text-emerald-800';
              else if (isSelected) style = 'border-red-400 bg-red-50 text-red-800';
              else                 style = 'border-slate-100 bg-slate-50 text-slate-400';
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={isAnswered}
                className={cn(
                  'w-full flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all',
                  style,
                  !isAnswered && 'cursor-pointer'
                )}
              >
                <span className="shrink-0 flex h-5 w-5 items-center justify-center rounded-full border text-[11px] font-bold mt-0.5">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1">{option}</span>
                {isAnswered && isCorrectOpt && <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />}
                {isAnswered && isSelected && !isCorrectOpt && <XCircle size={16} className="text-red-500 shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <Card className={cn(isCorrect ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50')}>
            <CardContent className="pt-4">
              <div className="flex items-start gap-2">
                {isCorrect
                  ? <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                  : <XCircle    size={16} className="text-red-500 mt-0.5 shrink-0" />}
                <div>
                  <p className={cn('text-sm font-semibold mb-1', isCorrect ? 'text-emerald-700' : 'text-red-700')}>
                    {isCorrect ? 'Correct!' : 'Incorrect'}
                  </p>
                  <p className="text-sm text-slate-600">{current.explanation}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex justify-between">
          <Button variant="outline" size="sm" onClick={() => setPhase('setup')}>Quit</Button>
          {isAnswered && (
            <Button onClick={handleNext} size="sm">
              {currentIdx < activeQuestions.length - 1 ? (<>Next <ChevronRight size={14} /></>) : 'Finish Test'}
            </Button>
          )}
        </div>
      </div>
    );
  }

  // ── REVIEW ───────────────────────────────────────────────────────────────────
  if (phase === 'review') {
    const lastAttempt = state.testAttempts.filter(a => a.level === level).at(-1);
    if (!lastAttempt) return null;
    const pct    = Math.round((lastAttempt.score / lastAttempt.total) * 100);
    const passed = lastAttempt.passed;

    return (
      <div className="max-w-xl mx-auto space-y-5">
        <Card className={cn(passed ? 'border-emerald-200' : 'border-orange-200')}>
          <CardContent className="pt-6 text-center">
            <div className={cn(
              'mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full',
              passed ? 'bg-emerald-100 text-emerald-600' : 'bg-orange-100 text-orange-600'
            )}>
              {passed ? <Trophy size={32} /> : <AlertTriangle size={32} />}
            </div>
            <h2 className="text-2xl font-bold text-slate-900">{pct}%</h2>
            <p className="text-slate-500 mt-1">{lastAttempt.score} / {lastAttempt.total} correct</p>
            <Badge variant={passed ? 'success' : 'warning'} className="mt-3 text-sm px-4 py-1">
              {passed ? '✓ PASSED' : '✗ Not Yet — Keep Studying'}
            </Badge>
          </CardContent>
        </Card>

        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-700">Question Review</h3>
          {activeQuestions.map((q, i) => {
            const chosen  = answers[i];
            const correct = chosen === q.correct;
            return (
              <div
                key={q.id}
                className={cn(
                  'rounded-lg border px-3 py-2.5 text-sm',
                  correct ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50'
                )}
              >
                <div className="flex items-start gap-2">
                  {correct
                    ? <CheckCircle2 size={14} className="text-emerald-500 mt-0.5 shrink-0" />
                    : <XCircle      size={14} className="text-red-500 mt-0.5 shrink-0" />}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-800 leading-snug">{q.question}</p>
                    {!correct && chosen !== undefined && (
                      <p className="text-xs text-red-600 mt-0.5">Your answer: {q.options[chosen]}</p>
                    )}
                    <p className={cn('text-xs mt-0.5', correct ? 'text-emerald-600' : 'text-slate-500')}>
                      {correct ? '✓ ' : 'Correct: '}{q.options[q.correct]}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <Button onClick={() => setPhase('setup')} className="w-full" variant="outline">
          <RotateCcw size={14} /> Try Again
        </Button>
      </div>
    );
  }

  return null;
}
