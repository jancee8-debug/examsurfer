'use client';

import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useAppState } from '@/lib/context';
import { Level, Syllabus } from '@/types';
import { GoalSetup } from './GoalSetup';
import { CalendarView } from './CalendarView';
import { Button } from '@/components/ui/button';

interface Props { level: Level; syllabus: Syllabus }

export function ScheduleTab({ level, syllabus }: Props) {
  const { state, dispatch } = useAppState();
  const goal = state.goalSettings[level];
  const [setupMode, setSetupMode] = useState(false);

  if (!goal || setupMode) {
    return <GoalSetup level={level} syllabus={syllabus} onSaved={() => setSetupMode(false)} />;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 text-slate-900">Study Schedule</h2>
          <p className="text-xs text-slate-500 text-slate-500 mt-0.5">
            Target: {new Date(goal.targetExamDate + 'T00:00:00').toLocaleDateString()} · {goal.dailyStudyMinutes}min/day
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setSetupMode(true)}>
            <RefreshCw size={13} /> Reconfigure
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => {
              if (confirm('Reset schedule for this level?')) dispatch({ type: 'RESET_LEVEL', level });
            }}
          >
            Reset
          </Button>
        </div>
      </div>
      <CalendarView level={level} />
    </div>
  );
}
