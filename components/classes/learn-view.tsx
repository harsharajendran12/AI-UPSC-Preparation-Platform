'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from '@/components/icons';
import { accentStyles } from '@/lib/modules';
import {
  adjacentLessons, chapterHref, clock, formatDuration, formats, formatSeconds, getLessonContext, learnHref, lessonFormats,
  lessonHref, segmentStarts, subjectHref, teachHref,
} from '@/lib/classes/meta';
import { useLessonProgress } from '@/lib/classes/progress/hooks';
import { recordFormatProgress } from '@/lib/classes/progress/store';
import type { FormatId, LessonMeta, LessonWithContent } from '@/lib/classes/types';
import { Breadcrumbs, DemoNote } from './primitives';
import { LessonWorkspace } from './workspace';
import { AnimationPlayer, AudioPlayer, MemoryCard, SCENE_SECONDS, StoryReader, Transcript } from './player/format-players';
import { useSimulatedPlayback, type Playback } from './player/use-playback';
import { currentSegment, EndAction, VideoPlayer } from './player/video-player';

export function LearnView({ lesson, format }: { lesson: LessonWithContent; format: FormatId }) {
  const { subject, chapter } = getLessonContext(lesson);
  const { ready, progress, status, percent } = useLessonProgress(lesson.id);
  const { prev, next } = adjacentLessons(lesson);

  return (
    <div className="mx-auto w-full max-w-[1400px] px-3 pb-10 pt-4 sm:px-4 md:px-8 md:pt-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3 md:mb-5">
        <div className="min-w-0">
          <Breadcrumbs items={[
            { label: 'AI Classes', href: '/classes' },
            { label: subject.name, href: subjectHref(subject.id) },
            { label: chapter.title, href: chapterHref(subject.id, chapter.id) },
            { label: lesson.title, href: lessonHref(lesson.id) },
            { label: formats[format].label },
          ]} />
          <h1 className="mt-2 font-display text-[22px] font-medium leading-tight tracking-[-.01em] md:text-[30px]">{lesson.title}</h1>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted">
            <span className="inline-flex items-center gap-1.5"><Icon name={formats[format].icon} size={14} />{formats[format].label} · {formatDuration(formatSeconds(lesson, format))}</span>
            {ready && <span className={status === 'completed' ? 'font-semibold text-jade' : status === 'in-progress' ? 'font-semibold text-brand' : ''}>{status === 'completed' ? 'Lesson completed' : status === 'in-progress' ? `Lesson ${percent}% complete` : 'Not started yet'}</span>}
            <span className="rounded bg-saffron-50 px-1.5 py-0.5 text-[10px] font-bold tracking-[.08em] text-saffron-600">DRAFT</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {prev && <Link href={learnHref(prev.id, lessonFormats(prev)[0])} className="btn-ghost h-9 px-3 text-[12px]" title={prev.title}><Icon name="back" size={14} /><span className="hidden sm:inline">Previous lesson</span></Link>}
          {next && <Link href={learnHref(next.id, lessonFormats(next)[0])} className="btn-ghost h-9 px-3 text-[12px]" title={next.title}><span className="hidden sm:inline">Next lesson</span><Icon name="arrow" size={14} /></Link>}
        </div>
      </div>

      {!ready ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]" aria-busy="true">
          <div className="aspect-video animate-pulse rounded-3xl bg-night/90" />
          <div className="hidden h-80 animate-pulse rounded-2xl bg-white lg:block" />
        </div>
      ) : format === 'story' ? (
        <StoryFormat lesson={lesson} key={format} />
      ) : format === 'mnemonic' ? (
        <MemoryFormat lesson={lesson} key={format} />
      ) : (
        <TimedFormat lesson={lesson} format={format} key={format} initial={progress?.formats[format]} next={next} />
      )}
    </div>
  );
}

// ——— Layout ————————————————————————————————————————————————————————————
function Layout({ lesson, format, player, contents, mobileContents, below, focusConcept }: {
  lesson: LessonWithContent; format: FormatId; player: ReactNode; contents?: ReactNode; mobileContents?: ReactNode; below?: ReactNode; focusConcept?: { index: number; title: string };
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0 space-y-5">
        {player}
        <div className="space-y-4 lg:hidden">
          <FormatSwitcher lesson={lesson} active={format} />
          {mobileContents}
        </div>
        {below}
        <LessonWorkspace lesson={lesson} />
        <div className="lg:hidden"><TeachPrompt lesson={lesson} focusConcept={focusConcept} /></div>
        <DemoNote>Draft lesson content prepared for this app. Media is simulated; no video or audio files are connected.</DemoNote>
      </div>
      <aside className="hidden space-y-4 lg:block">
        <div className="sticky top-24 space-y-4">
          <FormatSwitcher lesson={lesson} active={format} />
          {contents}
          <TeachPrompt lesson={lesson} focusConcept={focusConcept} />
        </div>
      </aside>
    </div>
  );
}

function FormatSwitcher({ lesson, active }: { lesson: LessonWithContent; active: FormatId }) {
  const { progress } = useLessonProgress(lesson.id);
  return (
    <nav aria-label="Lesson formats" className="rounded-2xl border border-line bg-white p-2">
      <div className="px-2 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-[.12em] text-subtle">Learn this lesson as</div>
      <ul className="scrollbar-none flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
        {lessonFormats(lesson).map(f => {
          const on = f === active;
          const fp = progress?.formats[f];
          return (
            <li key={f} className="shrink-0">
              <Link href={learnHref(lesson.id, f)} aria-current={on ? 'page' : undefined} replace
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] transition ${on ? 'bg-brand-50 font-semibold text-brand' : 'text-muted hover:bg-canvas hover:text-ink'}`}>
                <Icon name={formats[f].icon} size={16} />
                <span className="whitespace-nowrap">{formats[f].label}</span>
                {fp && <span className={`ml-auto hidden text-[11px] font-semibold tabular-nums lg:inline ${fp.completed ? 'text-jade' : 'text-subtle'}`}>{fp.completed ? '✓' : `${Math.round((fp.position / fp.duration) * 100)}%`}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function TeachPrompt({ lesson, focusConcept }: { lesson: LessonWithContent; focusConcept?: { index: number; title: string } }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-night p-5 text-white">
      <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-brand/40 blur-2xl" />
      <div className="relative flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.14em] text-white/50"><Icon name="spark" size={14} className="text-saffron-400" /> Live AI teaching</div>
      <p className="relative mt-2 text-[13.5px] leading-relaxed text-white/80">
        {focusConcept ? <>Want “{focusConcept.title}” explained another way? Continue with the AI teacher from this point.</> : <>Go through this lesson interactively: ask questions, get examples and test yourself.</>}
      </p>
      <Link href={`${teachHref(lesson.id)}${focusConcept ? `#concept-${focusConcept.index + 1}` : ''}`} className="relative mt-4 inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-[13px] font-semibold text-night transition hover:-translate-y-px">
        Learn this live <Icon name="arrow" size={14} />
      </Link>
      <p className="relative mt-2.5 text-[11px] text-white/40">Your place in this lesson is saved.</p>
    </div>
  );
}

// ——— Time-based formats: video, animation, audio, podcast ———————————————————
function TimedFormat({ lesson, format, initial, next }: { lesson: LessonWithContent; format: Exclude<FormatId, 'story' | 'mnemonic'>; initial?: { position: number; completed: boolean }; next?: LessonMeta }) {
  const { subject } = getLessonContext(lesson);
  const duration = formatSeconds(lesson, format);
  const pb = useSimulatedPlayback({
    duration,
    initialTime: initial && !initial.completed ? initial.position : 0,
    onSave: (t, spent) => recordFormatProgress(lesson.id, format, t, duration, spent),
  });
  const a = accentStyles[subject.accent];
  const usesSegments = format === 'video' || format === 'audio';
  const seg = usesSegments ? currentSegment(lesson, pb.time) : undefined;

  const endActions = (
    <>
      <EndAction href="#check" primary><Icon name="target" size={15} /> Check your understanding</EndAction>
      <EndAction href={teachHref(lesson.id)}><Icon name="spark" size={15} /> Learn it live</EndAction>
      {next && <EndAction href={learnHref(next.id, lessonFormats(next)[0])}>Next lesson <Icon name="arrow" size={14} /></EndAction>}
    </>
  );

  let player: ReactNode;
  let contents: ReactNode = null;
  let mobileContents: ReactNode = null;
  let below: ReactNode = null;

  if (format === 'video') {
    player = <VideoPlayer lesson={lesson} pb={pb} accentGradient={a.gradient} onEndActions={endActions} />;
  } else if (format === 'animation') {
    player = <AnimationPlayer lesson={lesson} pb={pb} />;
  } else {
    player = <AudioPlayer lesson={lesson} subject={subject} pb={pb} variant={format} />;
    below = <Transcript lesson={lesson} pb={pb} variant={format} />;
  }

  if (usesSegments) {
    contents = <SegmentList lesson={lesson} pb={pb} />;
    mobileContents = <SegmentChips lesson={lesson} pb={pb} />;
  } else if (format === 'animation') {
    const scenes = lesson.content!.scenes!.map((s, i) => ({ title: s.title, start: i * SCENE_SECONDS, seconds: SCENE_SECONDS }));
    contents = <SegmentList lesson={lesson} pb={pb} items={scenes} heading="Scenes" />;
    mobileContents = <SegmentChips lesson={lesson} pb={pb} items={scenes} />;
  }

  return <Layout lesson={lesson} format={format} player={player} contents={contents} mobileContents={mobileContents} below={below}
    focusConcept={seg && pb.time > 0 ? { index: seg.index, title: seg.segment.title } : undefined} />;
}

type Item = { title: string; start: number; seconds: number };
const segmentItems = (lesson: LessonWithContent): Item[] => {
  const starts = segmentStarts(lesson);
  return lesson.content!.segments.map((s, i) => ({ title: s.title, start: starts[i], seconds: s.seconds }));
};

function SegmentList({ lesson, pb, items = segmentItems(lesson), heading = 'Lesson chapters' }: { lesson: LessonWithContent; pb: Playback; items?: Item[]; heading?: string }) {
  return (
    <nav aria-label={heading} className="rounded-2xl border border-line bg-white p-2">
      <div className="flex items-center justify-between px-2 pb-1.5 pt-1">
        <span className="text-[11px] font-semibold uppercase tracking-[.12em] text-subtle">{heading}</span>
        <span className="text-[11px] tabular-nums text-subtle">{items.length}</span>
      </div>
      <ol>
        {items.map((it, i) => {
          const active = pb.time >= it.start && pb.time < it.start + it.seconds || (i === items.length - 1 && pb.time >= it.start);
          const done = pb.time >= it.start + it.seconds;
          return (
            <li key={it.title}>
              <button onClick={() => pb.seek(it.start + 0.01)} aria-current={active ? 'true' : undefined}
                className={`flex w-full items-start gap-3 rounded-xl px-2.5 py-2.5 text-left transition ${active ? 'bg-brand-50' : 'hover:bg-canvas'}`}>
                <span className={`mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${done && !active ? 'bg-jade text-white' : active ? 'bg-brand text-white' : 'bg-canvas text-muted ring-1 ring-line'}`}>
                  {done && !active ? <Icon name="tick" size={11} strokeWidth={3} /> : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[13px] leading-snug ${active ? 'font-semibold text-ink' : 'text-ink/80'}`}>{it.title}</span>
                  <span className="text-[11px] tabular-nums text-subtle">{clock(it.start)} · {formatDuration(it.seconds)}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function SegmentChips({ lesson, pb, items = segmentItems(lesson) }: { lesson: LessonWithContent; pb: Playback; items?: Item[] }) {
  return (
    <div className="scrollbar-none -mx-3 flex gap-2 overflow-x-auto px-3 sm:mx-0 sm:px-0" role="list" aria-label="Jump to a chapter">
      {items.map((it, i) => {
        const active = pb.time >= it.start && (pb.time < it.start + it.seconds || i === items.length - 1);
        return (
          <button key={it.title} role="listitem" onClick={() => pb.seek(it.start + 0.01)}
            className={`w-[200px] shrink-0 rounded-xl border px-3 py-2.5 text-left transition ${active ? 'border-brand-200 bg-brand-50' : 'border-line bg-white'}`}>
            <span className="block text-[10.5px] font-semibold tabular-nums text-subtle">{i + 1} · {clock(it.start)}</span>
            <span className={`mt-0.5 line-clamp-2 block text-[12.5px] leading-snug ${active ? 'font-semibold text-ink' : 'text-ink/80'}`}>{it.title}</span>
          </button>
        );
      })}
    </div>
  );
}

// ——— Text formats ———————————————————————————————————————————————————————
function StoryFormat({ lesson }: { lesson: LessonWithContent }) {
  const { progress } = useLessonProgress(lesson.id);
  const parts = lesson.content!.story!.parts;
  const duration = formatSeconds(lesson, 'story');
  const fp = progress?.formats.story;
  const [part, setPartState] = useState(() => (fp && !fp.completed ? Math.min(parts.length - 1, Math.round((fp.position / duration) * parts.length)) : 0));
  const lastRef = useRef(0);
  useEffect(() => { lastRef.current = Date.now(); }, []);
  // Reading time since the last page turn, capped so an idle tab doesn't inflate study time.
  const spent = () => { const now = Date.now(); const s = Math.min(300, (now - lastRef.current) / 1000); lastRef.current = now; return s; };

  const setPart = (n: number) => {
    setPartState(n);
    const furthest = Math.max(n, Math.round(((fp?.position ?? 0) / duration) * parts.length));
    recordFormatProgress(lesson.id, 'story', Math.round((furthest / parts.length) * duration), duration, spent());
  };
  const finish = () => recordFormatProgress(lesson.id, 'story', duration, duration, spent());

  const list = (
    <nav aria-label="Story parts" className="rounded-2xl border border-line bg-white p-2">
      <div className="px-2 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-[.12em] text-subtle">Parts</div>
      <ol>
        {parts.map((p, i) => (
          <li key={p.title}>
            <button onClick={() => setPart(i)} aria-current={i === part ? 'true' : undefined} className={`flex w-full gap-3 rounded-xl px-2.5 py-2 text-left text-[13px] transition ${i === part ? 'bg-brand-50 font-semibold text-ink' : 'text-ink/80 hover:bg-canvas'}`}>
              <span className="w-4 shrink-0 text-[11px] font-bold tabular-nums text-subtle">{i + 1}</span>{p.title}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );

  return <Layout lesson={lesson} format="story" player={<StoryReader lesson={lesson} part={part} setPart={setPart} finished={!!fp?.completed} onFinish={finish} />} contents={list} />;
}

function MemoryFormat({ lesson }: { lesson: LessonWithContent }) {
  const { progress } = useLessonProgress(lesson.id);
  const duration = formatSeconds(lesson, 'mnemonic');
  return <Layout lesson={lesson} format="mnemonic" player={<MemoryCard lesson={lesson} practised={!!progress?.formats.mnemonic?.completed} onPractised={() => recordFormatProgress(lesson.id, 'mnemonic', duration, duration, duration)} />} />;
}
