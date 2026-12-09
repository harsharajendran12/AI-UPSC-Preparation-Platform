'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Icon } from '@/components/icons';
import { ProgressRing } from '@/components/ui';
import { accentStyles } from '@/lib/modules';
import {
  availableLessons, formatDuration, formatOrder, formats, formatSeconds, getLesson, getLessonContext, learnHref, lessonFormats,
  lessonsByFormat, lessonSeconds, lessonsInSubject, relatedLessons, subjectHref, subjects, subjectStats, teachHref,
} from '@/lib/classes/meta';
import { formatStudyTime, lessonPercent, lessonState, relativeTime, useClassesState, useOverview } from '@/lib/classes/progress/hooks';
import { resetAllProgress } from '@/lib/classes/progress/store';
import type { FormatId, GSPaper } from '@/lib/classes/types';
import { FormatIcons, SampleTag, SubjectGlyph, Tag } from './primitives';
import { GroupProgress } from './progress-bits';

// ——— Continue learning ————————————————————————————————————————————————
export function ContinueLearning() {
  const o = useOverview();
  if (!o.ready) return <div className="h-[168px] animate-pulse rounded-3xl border border-line bg-white/60" aria-hidden="true" />;

  const lp = o.continueLesson;
  const lesson = lp ? getLesson(lp.lessonId) : availableLessons[0];
  if (!lesson) return null;
  const { subject, chapter, topic } = getLessonContext(lesson);
  const format: FormatId = lp?.lastFormat ?? 'video';
  const percent = lessonPercent(lp);
  const total = formatSeconds(lesson, format);
  const fp = lp?.formats[format];
  const left = fp ? Math.max(0, total - fp.position) : total;
  const a = accentStyles[subject.accent];

  return (
    <section aria-labelledby="continue-title" className="relative overflow-hidden rounded-3xl bg-night text-white shadow-lift">
      <div className="hero-grid absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/35 blur-3xl" />
      <div className="relative grid gap-6 p-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-7">
        <div className="flex min-w-0 gap-4 md:gap-5">
          <ProgressRing value={percent} size={76} stroke={6} className="text-saffron-400" track="text-white/10">
            <span className="text-[15px] font-bold tabular-nums">{percent}%</span>
          </ProgressRing>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[.14em] text-white/50">
              <span id="continue-title">{lp ? 'Continue learning' : 'Start here'}</span>
              {o.demoSeeded && lp && <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[9.5px] tracking-[.1em] text-white/60 ring-1 ring-white/15">DEMO PROGRESS</span>}
            </div>
            <div className="mt-2 truncate text-[12px] font-semibold text-saffron-400">{subject.name} · Ch {chapter.number} {chapter.title} · {topic.title}</div>
            <h2 className="mt-1 font-display text-[24px] font-medium leading-tight tracking-[-.01em] md:text-[28px]">{lesson.title}</h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-white/60">
              <span className="inline-flex items-center gap-1.5"><Icon name={formats[format].icon} size={14} />{formats[format].label}</span>
              <span className="inline-flex items-center gap-1.5"><Icon name="clock" size={14} />{lp ? `${formatDuration(left)} left of ${formatDuration(total)}` : formatDuration(total)}</span>
              {lp && <span>Last studied {relativeTime(lp.updatedAt)}</span>}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5 md:flex-col md:items-stretch">
          <Link href={learnHref(lesson.id, format)} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-[13.5px] font-semibold text-night shadow-lg transition hover:-translate-y-0.5">
            <Icon name="play" size={15} className="fill-current" /> {lp ? 'Resume lesson' : 'Start lesson'}
          </Link>
          <Link href={teachHref(lesson.id)} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 text-[13px] font-semibold text-white transition hover:bg-white/10">
            <Icon name="spark" size={15} className="text-saffron-400" /> Learn it live
          </Link>
        </div>
      </div>
      <div className="relative h-1 bg-white/10"><div className={`h-full bg-gradient-to-r ${a.gradient}`} style={{ width: `${percent}%` }} /></div>
    </section>
  );
}

// ——— Subject explorer ——————————————————————————————————————————————————
type PaperFilter = 'All' | 'Prelims' | GSPaper;
const matchesPaper = (paper: PaperFilter) => (s: (typeof subjects)[number]) =>
  paper === 'All' ? !s.papers.includes('Optional') : paper === 'Prelims' ? s.stage.includes('Prelims') : s.papers.includes(paper);
const filterLabels: Partial<Record<PaperFilter, string>> = { Qualifying: 'Papers A & B', Interview: 'Interview' };
/** Only filters that match at least one subject are shown. */
const paperFilters = (['All', 'Prelims', 'GS I', 'GS II', 'GS III', 'GS IV', 'Essay', 'CSAT', 'Qualifying', 'Optional', 'Interview'] as PaperFilter[])
  .filter(p => subjects.some(matchesPaper(p)));

export function SubjectExplorer() {
  const [paper, setPaper] = useState<PaperFilter>('All');
  const list = subjects.filter(matchesPaper(paper));

  return (
    <section id="subjects" aria-labelledby="subjects-title" className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="eyebrow">Explore subjects</div>
          <h2 id="subjects-title" className="mt-1 font-display text-[26px] font-medium tracking-[-.01em]">Choose where to begin</h2>
        </div>
        <div role="group" aria-label="Filter by examination paper" className="scrollbar-none -mx-1 flex max-w-full gap-1 overflow-x-auto px-1">
          {paperFilters.map(p => (
            <button key={p} onClick={() => setPaper(p)} aria-pressed={paper === p}
              className={`h-8 shrink-0 rounded-full px-3.5 text-[12px] font-semibold transition ${paper === p ? 'bg-ink text-white' : 'bg-white text-muted ring-1 ring-line hover:text-ink'}`}>
              {filterLabels[p] ?? p}
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-[repeat(2,minmax(0,1fr))] xl:grid-cols-[repeat(3,minmax(0,1fr))]">
        {list.map(s => {
          const st = subjectStats(s);
          const a = accentStyles[s.accent];
          return (
            <li key={s.id}>
              <Link href={subjectHref(s.id)} className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-transparent hover:shadow-lift md:p-5">
                <span className={`absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b ${a.gradient} transition-transform duration-500 group-hover:scale-y-100`} />
                <div className="flex items-start gap-3.5">
                  <SubjectGlyph subject={s} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate text-[15.5px] font-semibold text-ink">{s.name}</h3>
                      <span className="shrink-0 text-[10.5px] font-semibold tracking-[.06em] text-subtle">{s.papers.join(' · ')}</span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[12.5px] text-muted">{s.tagline}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3 text-[11.5px] text-muted">
                  <span><b className="font-semibold text-ink">{st.chapters}</b> {st.chapters === 1 ? 'chapter' : 'chapters'}</span>
                  <span className="h-3 w-px bg-line" />
                  <span><b className="font-semibold text-ink">{st.topics}</b> {st.topics === 1 ? 'topic' : 'topics'}</span>
                  <span className="h-3 w-px bg-line" />
                  <span className={st.available ? '' : 'text-subtle'}>{st.available ? <><b className="font-semibold text-ink">{st.available}</b> ready</> : 'In preparation'}</span>
                </div>
                <div className="mt-auto pt-3"><GroupProgress lessons={lessonsInSubject(s.id)} tone={a.bar} showLabel={st.available > 0} /></div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ——— Formats ——————————————————————————————————————————————————————————
export function FormatShelf() {
  const available = formatOrder.map(f => ({ meta: formats[f], lessons: lessonsByFormat(f) })).filter(x => x.lessons.length > 0);
  const [active, setActive] = useState<FormatId>(available[0]?.meta.id ?? 'video');
  const current = available.find(x => x.meta.id === active);
  if (!available.length) return null;

  return (
    <section aria-labelledby="formats-title" className="card overflow-hidden">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line px-5 py-4 md:px-6">
        <div>
          <div className="eyebrow">Browse by learning format</div>
          <h2 id="formats-title" className="mt-1 text-[16px] font-semibold tracking-[-.01em]">Learn the way that suits you</h2>
        </div>
        <SampleTag label="Draft content" />
      </div>
      <div className="grid md:grid-cols-[280px_minmax(0,1fr)]">
        <div role="tablist" aria-label="Learning formats" className="scrollbar-none flex gap-1.5 overflow-x-auto border-b border-line p-3 md:flex-col md:overflow-visible md:border-b-0 md:border-r">
          {available.map(({ meta, lessons }) => {
            const on = meta.id === active;
            return (
              <button key={meta.id} role="tab" aria-selected={on} aria-controls="format-panel" onClick={() => setActive(meta.id)}
                className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${on ? 'bg-brand-50 text-brand' : 'text-muted hover:bg-canvas hover:text-ink'}`}>
                <Icon name={meta.icon} size={18} className="shrink-0" />
                <span className="whitespace-nowrap text-[13px] font-semibold md:min-w-0 md:truncate">{meta.plural}</span>
                <span className={`ml-auto hidden rounded-full px-2 py-0.5 text-[10.5px] font-bold md:inline ${on ? 'bg-white text-brand' : 'bg-canvas text-subtle'}`}>{lessons.length}</span>
              </button>
            );
          })}
        </div>
        {current && (
          <div id="format-panel" role="tabpanel" key={current.meta.id} className="animate-fade-in p-4 md:p-5">
            <p className="max-w-[560px] text-[13px] leading-relaxed text-muted">{current.meta.description}</p>
            <ul className="mt-3 divide-y divide-line/70">
              {current.lessons.map(l => {
                const { subject } = getLessonContext(l);
                return (
                  <li key={l.id}>
                    <Link href={learnHref(l.id, current.meta.id)} className="group flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-canvas">
                      <SubjectGlyph subject={subject} size="sm" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13.5px] font-semibold text-ink group-hover:text-brand">{l.title}</span>
                        <span className="block truncate text-[11.5px] text-muted">{subject.name}</span>
                      </span>
                      <span className="shrink-0 text-[11.5px] tabular-nums text-subtle">{formatDuration(formatSeconds(l, current.meta.id))}</span>
                      <Icon name="arrow" size={15} className="shrink-0 text-subtle transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

// ——— Progress ——————————————————————————————————————————————————————————
export function ProgressPanel() {
  const o = useOverview();
  const [confirm, setConfirm] = useState(false);
  const metrics = [
    { label: 'Subjects explored', value: o.subjectsExplored, of: o.subjectsTotal },
    { label: 'Chapters completed', value: o.chaptersCompleted, of: o.chaptersWithContent },
    { label: 'Topics completed', value: o.topicsCompleted, of: o.topicsWithContent },
  ];
  const kindIcon = { studied: 'play', completed: 'check', quiz: 'target', session: 'spark' } as const;

  return (
    <section aria-labelledby="progress-title" className="card flex flex-col overflow-hidden">
      <div className="flex items-end justify-between gap-3 border-b border-line px-5 py-4 md:px-6">
        <div>
          <div className="eyebrow">Learning progress</div>
          <h2 id="progress-title" className="mt-1 text-[16px] font-semibold tracking-[-.01em]">Your classes so far</h2>
        </div>
        <div className="text-right">
          <div className="text-[22px] font-bold tabular-nums tracking-tight">{o.ready ? formatStudyTime(o.seconds) : '—'}</div>
          <div className="text-[11px] text-muted">learning time</div>
        </div>
      </div>
      <dl className="grid grid-cols-3 divide-x divide-line border-b border-line">
        {metrics.map(m => (
          <div key={m.label} className="px-3 py-4 text-center md:px-4">
            <dt className="text-[11px] leading-tight text-muted">{m.label}</dt>
            <dd className="mt-1.5 text-[20px] font-bold tabular-nums tracking-tight text-ink">
              {o.ready ? m.value : '—'}<span className="text-[13px] font-semibold text-subtle">/{m.of}</span>
            </dd>
            <div className="mx-auto mt-2 h-1 w-14 overflow-hidden rounded-full bg-[#efede7]">
              <div className="h-full rounded-full bg-brand transition-[width] duration-700" style={{ width: `${o.ready && m.of ? (m.value / m.of) * 100 : 0}%` }} />
            </div>
          </div>
        ))}
      </dl>
      <div className="flex-1 px-5 py-4 md:px-6">
        <div className="text-[12px] font-semibold text-ink">Recent activity</div>
        {o.ready && o.activity.length === 0 && <p className="mt-3 text-[12.5px] text-muted">Your lessons and live sessions will appear here.</p>}
        <ol className="mt-3 space-y-3">
          {o.activity.slice(0, 5).map(e => {
            const l = getLesson(e.lessonId);
            if (!l) return null;
            return (
              <li key={e.id} className="flex gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-canvas text-muted"><Icon name={kindIcon[e.kind]} size={13} /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-semibold text-ink">{l.title}</p>
                  <p className="truncate text-[11.5px] text-muted">{e.detail} · {relativeTime(e.at)}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-canvas/50 px-5 py-2.5 text-[11px] text-subtle md:px-6">
        <span>Saved in this browser{o.demoSeeded ? ' · includes demo progress' : ''}</span>
        {confirm ? (
          <span className="flex items-center gap-2">
            <button onClick={() => { resetAllProgress(false); setConfirm(false); }} className="font-semibold text-rose hover:underline">Clear all</button>
            <button onClick={() => { resetAllProgress(true); setConfirm(false); }} className="font-semibold text-brand hover:underline">Restore demo</button>
            <button onClick={() => setConfirm(false)} className="font-semibold text-muted hover:underline">Cancel</button>
          </span>
        ) : (
          <button onClick={() => setConfirm(true)} className="inline-flex items-center gap-1 font-semibold text-muted hover:text-ink"><Icon name="refresh" size={12} /> Reset</button>
        )}
      </div>
    </section>
  );
}

// ——— Recommendations ———————————————————————————————————————————————————
export function Recommended() {
  const { state, ready } = useClassesState();
  const picks = useMemo(() => {
    // Deterministic sample logic: lessons related to what you are studying, then other unfinished lessons.
    const recent = Object.values(state.lessons).sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
    const related = recent.flatMap(lp => { const l = getLesson(lp.lessonId); return l ? relatedLessons(l) : []; });
    const pool = [...related, ...availableLessons];
    const seen = new Set<string>();
    return pool.filter(l => {
      if (seen.has(l.id) || !lessonFormats(l).length || lessonState(state.lessons[l.id]) !== 'not-started') return false;
      seen.add(l.id);
      return true;
    }).slice(0, 3);
  }, [state]);

  return (
    <section aria-labelledby="recommended-title" className="card overflow-hidden">
      <div className="flex items-end justify-between gap-3 border-b border-line px-5 py-4 md:px-6">
        <div>
          <div className="eyebrow">Suggested next</div>
          <h2 id="recommended-title" className="mt-1 text-[16px] font-semibold tracking-[-.01em]">Recommended lessons</h2>
        </div>
        <SampleTag label="Sample" />
      </div>
      <ol className="p-2">
        {ready && picks.map((l, i) => {
          const { subject, chapter } = getLessonContext(l);
          return (
            <li key={l.id}>
              <Link href={`/classes/lesson/${l.id}`} className="group flex items-start gap-3.5 rounded-xl p-3 transition-colors hover:bg-canvas">
                <span className="mt-0.5 font-display text-[22px] leading-none text-subtle">{String(i + 1).padStart(2, '0')}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold text-muted">{subject.name} · {chapter.title}</span>
                  <span className="mt-0.5 block text-[14px] font-semibold leading-snug text-ink group-hover:text-brand">{l.title}</span>
                  <span className="mt-2 flex items-center gap-2">
                    <FormatIcons ids={lessonFormats(l)} />
                    <Tag>{formatDuration(lessonSeconds(l))}</Tag>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
        {ready && !picks.length && <li className="p-4 text-[12.5px] text-muted">You have started every lesson. Keep going — finish the ones in progress.</li>}
        {!ready && <li className="h-[260px]" aria-hidden="true" />}
      </ol>
      <p className="border-t border-line px-5 py-3 text-[11px] leading-relaxed text-subtle md:px-6">
        Based on demonstration data and the lessons you have opened. Personalised recommendations are not connected yet.
      </p>
    </section>
  );
}
