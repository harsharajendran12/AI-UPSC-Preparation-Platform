'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/icons';
import { formatDuration, getLesson, getLessonContext, isAvailable, lessonSeconds, sessionHref, subjects, teachHref } from '@/lib/classes/meta';
import { relativeTime, useOverview } from '@/lib/classes/progress/hooks';
import { SubjectGlyph } from '../primitives';

const firstReady = (subjectId: string) => subjects.find(s => s.id === subjectId)!.chapters.find(c => c.topics.some(t => t.lessonIds.some(id => isAvailable(getLesson(id)!))));
const readyIn = (ids: string[]) => ids.map(id => getLesson(id)!).filter(isAvailable);

/** Subject → Chapter → Topic → Start. Shown as three columns on large screens and stacked steps on small ones. */
export function SessionPicker() {
  const [subjectId, setSubjectId] = useState('polity');
  const subject = subjects.find(s => s.id === subjectId)!;
  const [chapterId, setChapterId] = useState(firstReady('polity')?.id ?? subject.chapters[0].id);
  const chapter = subject.chapters.find(c => c.id === chapterId) ?? subject.chapters[0];
  const [topicId, setTopicId] = useState<string | null>(null);
  const topic = chapter.topics.find(t => t.id === topicId) ?? chapter.topics.find(t => readyIn(t.lessonIds).length) ?? null;
  const o = useOverview();

  const pickSubject = (id: string) => { setSubjectId(id); setChapterId(firstReady(id)?.id ?? subjects.find(s => s.id === id)!.chapters[0].id); setTopicId(null); };
  const pickChapter = (id: string) => { setChapterId(id); setTopicId(null); };

  const col = 'rounded-2xl border border-line bg-white p-2';
  const step = (n: number, label: string) => <div className="flex items-center gap-2 px-2 pb-2 pt-1.5 text-[11px] font-semibold uppercase tracking-[.12em] text-subtle"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] text-white">{n}</span>{label}</div>;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-[repeat(3,minmax(0,1fr))]">
        <div className={col}>
          {step(1, 'Subject')}
          <ul role="radiogroup" aria-label="Subject" className="max-h-[420px] space-y-0.5 overflow-y-auto">
            {subjects.map(s => {
              const count = s.chapters.flatMap(c => c.topics.flatMap(t => readyIn(t.lessonIds))).length;
              const on = s.id === subjectId;
              return (
                <li key={s.id}>
                  <button role="radio" aria-checked={on} onClick={() => pickSubject(s.id)} disabled={!count}
                    className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition disabled:cursor-not-allowed disabled:opacity-45 ${on ? 'bg-brand-50' : 'hover:bg-canvas'}`}>
                    <SubjectGlyph subject={s} size="sm" />
                    <span className="min-w-0 flex-1 truncate text-[13.5px] font-semibold text-ink">{s.name}</span>
                    <span className="text-[11px] text-subtle">{count ? `${count} ready` : 'Soon'}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className={col}>
          {step(2, 'Chapter')}
          <ul role="radiogroup" aria-label="Chapter" className="space-y-0.5">
            {subject.chapters.map(c => {
              const count = c.topics.flatMap(t => readyIn(t.lessonIds)).length;
              const on = c.id === chapter.id;
              return (
                <li key={c.id}>
                  <button role="radio" aria-checked={on} onClick={() => pickChapter(c.id)} disabled={!count}
                    className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition disabled:cursor-not-allowed disabled:opacity-45 ${on ? 'bg-brand-50' : 'hover:bg-canvas'}`}>
                    <span className="w-6 text-[11px] font-bold tabular-nums text-subtle">{String(c.number).padStart(2, '0')}</span>
                    <span className="min-w-0 flex-1 text-[13.5px] font-semibold text-ink">{c.title}</span>
                    {!count && <span className="text-[11px] text-subtle">Soon</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className={col}>
          {step(3, 'Topic')}
          <ul className="space-y-1.5">
            {chapter.topics.map(t => {
              const ready = readyIn(t.lessonIds);
              const on = topic?.id === t.id;
              return (
                <li key={t.id}>
                  <button onClick={() => setTopicId(t.id)} disabled={!ready.length} aria-pressed={on}
                    className={`w-full rounded-xl px-3 py-2.5 text-left transition disabled:cursor-not-allowed disabled:opacity-45 ${on ? 'bg-brand-50 ring-1 ring-brand-200' : 'hover:bg-canvas'}`}>
                    <span className="block text-[13.5px] font-semibold text-ink">{t.title}</span>
                    <span className="block text-[11.5px] text-muted">{ready.length ? t.summary : 'Lessons in preparation'}</span>
                  </button>
                  {on && ready.map(l => (
                    <Link key={l.id} href={teachHref(l.id)} className="mt-1.5 flex animate-fade-in items-center gap-3 rounded-xl bg-night px-3.5 py-3 text-white transition hover:bg-night-2">
                      <Icon name="spark" size={16} className="shrink-0 text-saffron-400" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] font-semibold">Start: {l.title}</span>
                        <span className="block text-[11px] text-white/50">{formatDuration(lessonSeconds(l))} lesson · {l.ideas} ideas</span>
                      </span>
                      <Icon name="arrow" size={15} />
                    </Link>
                  ))}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <section aria-labelledby="recent-sessions">
        <h2 id="recent-sessions" className="text-[14px] font-semibold">Recent sessions</h2>
        {o.ready && o.sessions.length === 0 && <p className="mt-2 text-[13px] text-muted">Completed sessions and their summaries will appear here.</p>}
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {o.sessions.slice(0, 6).map(s => {
            const l = getLesson(s.lessonId);
            if (!l) return null;
            const { subject } = getLessonContext(l);
            return (
              <li key={s.id}>
                <Link href={sessionHref(s.id)} className="group flex items-center gap-3 rounded-xl border border-line bg-white p-3 transition hover:border-brand-200">
                  <SubjectGlyph subject={subject} size="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-semibold text-ink group-hover:text-brand">{l.title}</span>
                    <span className="block text-[11.5px] text-muted">{relativeTime(s.startedAt)} · {s.conceptsCovered.length} ideas · {s.checks.filter(c => c.correct).length}/{s.checks.length} checks</span>
                  </span>
                  <Icon name="chevron" size={15} className="text-subtle" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
