'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/icons';
import { ProgressRing } from '@/components/ui';
import { accentStyles } from '@/lib/modules';
import { chapterHref, formatDuration, getLesson, isAvailable, lessonFormats, lessonHref, lessonSeconds, lessonsInSubject, teachHref } from '@/lib/classes/meta';
import { aggregate, lessonState, useClassesState } from '@/lib/classes/progress/hooks';
import type { Chapter, LessonMeta, Subject, Topic } from '@/lib/classes/types';
import { FormatIcons, Tag } from './primitives';
import { GroupProgress, LessonStatusMark, LessonStatusText } from './progress-bits';

export function LessonRow({ lesson, compact = false }: { lesson: LessonMeta; compact?: boolean }) {
  const ready = isAvailable(lesson);
  if (!ready) {
    return (
      <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-subtle">
        <LessonStatusMark lessonId={lesson.id} preparing />
        <span className="min-w-0 flex-1 truncate text-[13.5px]">{lesson.title}</span>
        <Tag>In preparation</Tag>
      </div>
    );
  }
  return (
    <div className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-canvas">
      <LessonStatusMark lessonId={lesson.id} />
      <Link href={lessonHref(lesson.id)} className="min-w-0 flex-1">
        <span className="block truncate text-[13.5px] font-semibold text-ink group-hover:text-brand">{lesson.title}</span>
        <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11.5px]">
          <LessonStatusText lessonId={lesson.id} />
          <span className="text-subtle">· {formatDuration(lessonSeconds(lesson))} · {lesson.level}</span>
        </span>
      </Link>
      {!compact && <FormatIcons ids={lessonFormats(lesson)} className="hidden md:inline-flex" />}
      <Link href={teachHref(lesson.id)} title="Learn this live with the AI teacher" aria-label={`Learn ${lesson.title} live with the AI teacher`}
        className="hidden h-8 items-center gap-1.5 rounded-lg px-2.5 text-[11.5px] font-semibold text-muted ring-1 ring-line transition hover:bg-white hover:text-brand hover:ring-brand-200 sm:inline-flex">
        <Icon name="spark" size={13} /> Live
      </Link>
      <Link href={lessonHref(lesson.id)} aria-hidden="true" tabIndex={-1} className="text-subtle"><Icon name="chevron" size={16} /></Link>
    </div>
  );
}

export function TopicBlock({ topic, lessons }: { topic: Topic; lessons: LessonMeta[] }) {
  return (
    <div className="py-2">
      <div className="flex items-baseline justify-between gap-3 px-3">
        <h4 className="text-[12px] font-semibold uppercase tracking-[.1em] text-subtle">{topic.title}</h4>
        <span className="hidden truncate text-[11.5px] text-subtle sm:block">{topic.summary}</span>
      </div>
      <ul className="mt-1">{lessons.map(l => <li key={l.id}><LessonRow lesson={l} /></li>)}</ul>
    </div>
  );
}

type Filter = 'all' | 'ready' | 'in-progress' | 'completed';
const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' }, { id: 'ready', label: 'Ready to learn' }, { id: 'in-progress', label: 'In progress' }, { id: 'completed', label: 'Completed' },
];

export function SyllabusExplorer({ subject }: { subject: Subject }) {
  const { state } = useClassesState();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<Set<string>>(() => new Set([subject.chapters.find(c => c.topics.some(t => t.lessonIds.some(id => isAvailable(getLesson(id)!))))?.id ?? subject.chapters[0].id]));
  const a = accentStyles[subject.accent];
  const q = query.trim().toLowerCase();
  const searching = q.length > 0 || filter !== 'all';

  const matches = (lesson: LessonMeta, topic: Topic, chapter: Chapter) => {
    if (filter === 'ready' && !isAvailable(lesson)) return false;
    if (filter === 'in-progress' && lessonState(state.lessons[lesson.id]) !== 'in-progress') return false;
    if (filter === 'completed' && lessonState(state.lessons[lesson.id]) !== 'completed') return false;
    if (!q) return true;
    return `${lesson.title} ${topic.title} ${topic.summary} ${chapter.title}`.toLowerCase().includes(q);
  };

  const view = subject.chapters.map(chapter => ({
    chapter,
    topics: chapter.topics.map(topic => ({ topic, lessons: topic.lessonIds.map(id => getLesson(id)!).filter(l => matches(l, topic, chapter)) })).filter(t => t.lessons.length),
  })).filter(c => c.topics.length);

  const toggle = (id: string) => setOpen(prev => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  const allOpen = view.every(v => open.has(v.chapter.id));

  return (
    <section aria-labelledby="syllabus-title">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="eyebrow">Syllabus</div>
          <h2 id="syllabus-title" className="mt-1 font-display text-[24px] font-medium tracking-[-.01em]">Chapters and topics</h2>
        </div>
        <div className="flex items-center gap-2">
          <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-xl border border-line bg-white px-3 text-[13px] shadow-card focus-within:border-brand-200 md:w-[280px] md:flex-none">
            <Icon name="search" size={15} className="shrink-0 text-subtle" />
            <span className="sr-only">Search topics and lessons</span>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder={`Search ${subject.shortName}…`} className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-subtle" />
            {query && <button onClick={() => setQuery('')} aria-label="Clear search" className="text-subtle hover:text-ink"><Icon name="close" size={14} /></button>}
          </label>
          <button onClick={() => setOpen(allOpen ? new Set() : new Set(view.map(v => v.chapter.id)))} className="btn-ghost h-10 shrink-0 px-3 text-[12px]">
            <Icon name={allOpen ? 'shrink' : 'expand'} size={14} /><span className="hidden sm:inline">{allOpen ? 'Collapse all' : 'Expand all'}</span>
          </button>
        </div>
      </div>

      <div role="group" aria-label="Filter lessons" className="scrollbar-none -mx-1 mt-4 flex gap-1.5 overflow-x-auto px-1">
        {filters.map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)} aria-pressed={filter === f.id}
            className={`h-8 shrink-0 rounded-full px-3.5 text-[12px] font-semibold transition ${filter === f.id ? 'bg-ink text-white' : 'bg-white text-muted ring-1 ring-line hover:text-ink'}`}>{f.label}</button>
        ))}
      </div>

      <ol className="mt-5 space-y-3">
        {view.map(({ chapter, topics }) => {
          const isOpen = searching || open.has(chapter.id);
          const chapterLessons = chapter.topics.flatMap(t => t.lessonIds.map(id => getLesson(id)!));
          const agg = aggregate(state, chapterLessons);
          return (
            <li key={chapter.id} className={`overflow-hidden rounded-2xl border bg-white transition-shadow ${isOpen ? 'border-line shadow-card' : 'border-line/80'}`}>
              <div className="flex items-stretch">
                <button onClick={() => toggle(chapter.id)} aria-expanded={isOpen} aria-controls={`ch-${chapter.id}`} className="flex min-w-0 flex-1 items-center gap-4 p-4 text-left md:gap-5 md:p-5">
                  <span className={`font-display text-[30px] font-medium leading-none tabular-nums md:text-[36px] ${isOpen ? a.text : 'text-[#d6d3cb]'}`}>{String(chapter.number).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15.5px] font-semibold text-ink">{chapter.title}</span>
                    <span className="mt-0.5 block truncate text-[12.5px] text-muted">{chapter.summary}</span>
                    <span className="mt-2.5 block max-w-[320px]"><GroupProgress lessons={chapterLessons} tone={a.bar} /></span>
                  </span>
                  <span className="hidden shrink-0 text-right text-[11.5px] text-muted sm:block">
                    {chapter.topics.length} topics<br />{agg.total ? `${agg.total} ready` : 'In preparation'}
                  </span>
                  <Icon name="down" size={18} className={`shrink-0 text-subtle transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>
              <div id={`ch-${chapter.id}`} className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <div className="border-t border-line px-2 pb-3 pt-1 md:px-4">
                    {topics.map(({ topic, lessons }) => <TopicBlock key={topic.id} topic={topic} lessons={lessons} />)}
                    <div className="px-3 pt-1">
                      <Link href={chapterHref(subject.id, chapter.id)} className="group inline-flex items-center gap-1 text-[12px] font-semibold text-brand">
                        Open chapter view <Icon name="arrow" size={13} className="transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      {view.length === 0 && (
        <div className="mt-5 rounded-2xl border border-dashed border-line bg-white/60 px-6 py-10 text-center">
          <p className="text-[14px] font-semibold text-ink">No lessons match</p>
          <p className="mt-1 text-[12.5px] text-muted">Try a different word, or clear the filters.</p>
          <button onClick={() => { setQuery(''); setFilter('all'); }} className="btn-ghost mx-auto mt-4 h-9 text-[12px]">Clear filters</button>
        </div>
      )}
    </section>
  );
}

export function SubjectProgressRing({ subject }: { subject: Subject }) {
  const { state, ready } = useClassesState();
  const agg = aggregate(state, lessonsInSubject(subject.id));
  const a = accentStyles[subject.accent];
  return (
    <div className="flex items-center gap-4">
      <ProgressRing value={ready ? agg.percent : 0} size={72} stroke={6} className={a.text}>
        <span className="text-[15px] font-bold tabular-nums">{ready ? `${agg.percent}%` : '—'}</span>
      </ProgressRing>
      <div className="text-[12.5px] leading-relaxed text-muted">
        <div className="text-[14px] font-semibold text-ink">Your progress</div>
        {agg.total ? <>{ready ? agg.completed : '—'} of {agg.total} ready lessons complete<br />{ready ? agg.started : '—'} started</> : <>No lessons ready yet</>}
      </div>
    </div>
  );
}
