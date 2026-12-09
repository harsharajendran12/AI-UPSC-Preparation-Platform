'use client';
import { Icon } from '@/components/icons';
import { aggregate, useClassesState, useLessonProgress } from '@/lib/classes/progress/hooks';
import type { LessonMeta } from '@/lib/classes/types';

/** Small round status marker for a lesson row. */
export function LessonStatusMark({ lessonId, preparing = false }: { lessonId: string; preparing?: boolean }) {
  const { status, percent, ready } = useLessonProgress(lessonId);
  if (preparing) return <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-dashed border-[#d6d3cb] text-subtle" title="In preparation"><Icon name="clock" size={13} /></span>;
  if (!ready || status === 'not-started') return <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#e3e0d8]" title="Not started" />;
  if (status === 'completed') return <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-jade text-white" title="Completed"><Icon name="tick" size={14} strokeWidth={2.6} /></span>;
  const r = 11, c = 2 * Math.PI * r;
  return (
    <span className="relative flex h-7 w-7 shrink-0 items-center justify-center" title={`${percent}% complete`}>
      <svg width="28" height="28" className="-rotate-90" aria-hidden="true">
        <circle cx="14" cy="14" r={r} fill="none" stroke="#e9e6df" strokeWidth="2.5" />
        <circle cx="14" cy="14" r={r} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-brand" strokeDasharray={c} strokeDashoffset={c * (1 - percent / 100)} />
      </svg>
      <span className="sr-only">{percent}% complete</span>
    </span>
  );
}

export function LessonStatusText({ lessonId }: { lessonId: string }) {
  const { status, percent, ready, sessions } = useLessonProgress(lessonId);
  if (!ready) return <span className="text-subtle">&nbsp;</span>;
  const live = sessions.filter(s => s.endedAt).length;
  const parts = [status === 'completed' ? 'Completed' : status === 'in-progress' ? `${percent}% watched` : 'Not started'];
  if (live) parts.push(`${live} live session${live > 1 ? 's' : ''}`);
  return <span className={status === 'completed' ? 'font-semibold text-jade' : status === 'in-progress' ? 'font-semibold text-brand' : 'text-muted'}>{parts.join(' · ')}</span>;
}

/** Thin progress meter across a group of lessons. */
export function GroupProgress({ lessons, tone = 'bg-brand', showLabel = true }: { lessons: LessonMeta[]; tone?: string; showLabel?: boolean }) {
  const { state, ready } = useClassesState();
  const agg = aggregate(state, lessons);
  if (!agg.total) return showLabel ? <span className="text-[11.5px] text-subtle">Lessons in preparation</span> : null;
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#efede7]">
        <div className={`h-full rounded-full transition-[width] duration-700 ease-out ${tone}`} style={{ width: `${ready ? agg.percent : 0}%` }} />
      </div>
      {showLabel && <span className="shrink-0 text-[11.5px] font-semibold tabular-nums text-muted">{ready ? `${agg.completed}/${agg.total}` : '—'} done</span>}
    </div>
  );
}
