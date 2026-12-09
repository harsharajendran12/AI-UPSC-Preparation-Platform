'use client';
import Link from 'next/link';
import { Icon } from '@/components/icons';
import { clock, formatDuration, formats, formatSeconds, learnHref, lessonFormats, sessionHref, teachHref } from '@/lib/classes/meta';
import { relativeTime, useLessonProgress } from '@/lib/classes/progress/hooks';
import { setLessonComplete } from '@/lib/classes/progress/store';
import type { LessonWithContent } from '@/lib/classes/types';

export function LessonStatusBanner({ lesson }: { lesson: LessonWithContent }) {
  const { status, percent, ready, progress } = useLessonProgress(lesson.id);
  if (!ready) return <div className="h-9" aria-hidden="true" />;
  return (
    <div className="flex flex-wrap items-center gap-3">
      {status === 'completed' && <span className="chip bg-jade-50 text-jade"><Icon name="tick" size={13} strokeWidth={2.6} /> Completed</span>}
      {status === 'in-progress' && <span className="chip bg-brand-50 text-brand">{percent}% complete</span>}
      {status === 'not-started' && <span className="chip bg-canvas text-muted ring-1 ring-line">Not started</span>}
      {progress && <span className="text-[12px] text-subtle">Last opened {relativeTime(progress.updatedAt)}</span>}
      <button onClick={() => setLessonComplete(lesson.id, status !== 'completed')} className="text-[12px] font-semibold text-muted underline-offset-2 hover:text-ink hover:underline">
        {status === 'completed' ? 'Mark as not complete' : 'Mark as complete'}
      </button>
    </div>
  );
}

export function LearningChoice({ lesson }: { lesson: LessonWithContent }) {
  const { progress, ready, sessions } = useLessonProgress(lesson.id);
  const ids = lessonFormats(lesson);
  const resumeFormat = progress?.lastFormat && ids.includes(progress.lastFormat) ? progress.lastFormat : ids[0];
  const resumeAt = progress?.formats[resumeFormat]?.position ?? 0;
  const resumeDone = progress?.formats[resumeFormat]?.completed;
  const finished = sessions.filter(s => s.endedAt).sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt));

  return (
    <section aria-labelledby="choice-title" className="space-y-4">
      <h2 id="choice-title" className="font-display text-[24px] font-medium tracking-[-.01em]">How would you like to learn?</h2>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        {/* 1. Prepared lesson */}
        <div className="card flex flex-col p-5 md:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand"><Icon name="film" size={19} /></span>
            <div>
              <div className="eyebrow">Option 1</div>
              <h3 className="text-[16px] font-semibold text-ink">Follow the prepared lesson</h3>
            </div>
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-muted">A structured class you can pause, replay and revisit. Choose a format — your place is saved in each one.</p>
          <ul className="mt-4 divide-y divide-line/70 rounded-xl border border-line">
            {ids.map(f => {
              const fp = progress?.formats[f];
              const total = formatSeconds(lesson, f);
              const pct = fp ? Math.round((fp.position / Math.max(1, fp.duration)) * 100) : 0;
              return (
                <li key={f}>
                  <Link href={learnHref(lesson.id, f)} className="group flex items-center gap-3 px-3.5 py-3 transition-colors hover:bg-canvas">
                    <Icon name={formats[f].icon} size={17} className="shrink-0 text-muted group-hover:text-brand" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13.5px] font-semibold text-ink">{formats[f].label}</span>
                      <span className="block text-[11.5px] text-subtle">{formats[f].verb} · {formatDuration(total)}</span>
                    </span>
                    {ready && fp && <span className={`text-[11.5px] font-semibold tabular-nums ${fp.completed ? 'text-jade' : 'text-brand'}`}>{fp.completed ? 'Done' : `${pct}%`}</span>}
                    <Icon name="chevron" size={15} className="text-subtle" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link href={learnHref(lesson.id, resumeFormat)} className="btn-primary h-11 px-5">
              <Icon name="play" size={15} className="fill-current" />
              {ready && resumeAt > 0 && !resumeDone ? `Resume ${formats[resumeFormat].label.toLowerCase()} at ${clock(resumeAt)}` : ready && resumeDone ? 'Review lesson' : 'Start lesson'}
            </Link>
            <span className="text-[11.5px] text-subtle">Demonstration player · no media file connected</span>
          </div>
        </div>

        {/* 2. Live AI teaching */}
        <div className="relative flex flex-col overflow-hidden rounded-2xl bg-night p-5 text-white shadow-lift md:p-6">
          <div className="hero-grid absolute inset-0 opacity-50" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/40 blur-3xl" />
          <div className="relative flex items-center gap-3">
            <TeacherAvatar />
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[.14em] text-white/45">Option 2</div>
              <h3 className="text-[16px] font-semibold">Learn interactively with an AI teacher</h3>
            </div>
          </div>
          <ul className="relative mt-4 space-y-2 text-[13px] text-white/70">
            {['Explains each idea in the style you choose', 'Gives examples and compares concepts', 'Asks you questions and checks understanding', 'Ends with a summary of what you covered'].map(x => (
              <li key={x} className="flex gap-2.5"><Icon name="tick" size={15} className="mt-0.5 shrink-0 text-saffron-400" strokeWidth={2.4} />{x}</li>
            ))}
          </ul>
          <div className="relative mt-auto pt-5">
            <Link href={teachHref(lesson.id)} className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-[13.5px] font-semibold text-night shadow-lg transition hover:-translate-y-0.5">
              <Icon name="spark" size={15} /> Start live session
            </Link>
            <p className="mt-3 text-[11.5px] text-white/45">Simulated teacher in this preview — responses come from the prepared lesson material.</p>
            {ready && finished.length > 0 && (
              <div className="mt-4 border-t border-white/10 pt-3">
                <div className="text-[11px] font-semibold uppercase tracking-[.12em] text-white/40">Your sessions</div>
                <ul className="mt-2 space-y-1">
                  {finished.slice(0, 3).map(s => (
                    <li key={s.id}>
                      <Link href={sessionHref(s.id)} className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-[12.5px] text-white/70 transition hover:bg-white/5 hover:text-white">
                        <span>{relativeTime(s.startedAt)} · {s.conceptsCovered.length} concept{s.conceptsCovered.length === 1 ? '' : 's'}</span>
                        <span className="text-[11.5px] font-semibold text-saffron-400">Summary</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TeacherAvatar({ size = 40, speaking = false }: { size?: number; speaking?: boolean }) {
  return (
    <span className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
      {speaking && <span className="absolute inset-0 animate-ping rounded-full bg-saffron-400/40" />}
      <span className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-saffron-400 to-saffron-600 font-display text-white shadow-[0_6px_20px_-6px_rgba(238,138,26,.7)]" style={{ fontSize: size * 0.45 }}>
        आ
      </span>
    </span>
  );
}
