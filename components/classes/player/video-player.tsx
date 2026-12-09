'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/icons';
import { segmentStarts } from '@/lib/classes/meta';
import type { LessonWithContent, LessonSegment } from '@/lib/classes/types';
import { controlButtonClass, PlayPause, SeekBar, SkipButton, SpeedMenu, TimeLabel, VolumeControl } from './controls';
import type { Playback } from './use-playback';

export const sentences = (text: string) => text.match(/[^.!?]+[.!?]+["”’]?/g)?.map(s => s.trim()) ?? [text];

export function currentSegment(lesson: LessonWithContent, time: number) {
  const starts = segmentStarts(lesson);
  let i = 0;
  for (let k = 0; k < starts.length; k++) if (time >= starts[k]) i = k;
  const seg = lesson.content!.segments[i];
  const local = Math.min(1, Math.max(0, (time - starts[i]) / seg.seconds));
  return { index: i, segment: seg, start: starts[i], local };
}

/** Keyboard shortcuts shared by the media players. */
export function usePlayerKeys(pb: Playback, extra?: (e: React.KeyboardEvent) => boolean) {
  return (e: React.KeyboardEvent) => {
    const el = e.target as HTMLElement;
    const interactive = el !== e.currentTarget && !!el.closest('input, button, a, [role="menu"]');
    // Let focused controls handle their own keys (Space on a button, arrows on a slider).
    if (interactive && (e.key === ' ' || e.key === 'Enter' || el.tagName === 'INPUT' || el.closest('[role="menu"]'))) return;
    if (extra?.(e)) return;
    const k = e.key.toLowerCase();
    if (k === ' ' || k === 'k') { e.preventDefault(); pb.toggle(); }
    else if (k === 'arrowleft') { e.preventDefault(); pb.skip(-5); }
    else if (k === 'arrowright') { e.preventDefault(); pb.skip(5); }
    else if (k === 'j') pb.skip(-10);
    else if (k === 'l') pb.skip(10);
    else if (k === 'm') pb.toggleMute();
  };
}

export function VideoPlayer({ lesson, pb, accentGradient, onEndActions }: { lesson: LessonWithContent; pb: Playback; accentGradient: string; onEndActions: React.ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [captions, setCaptions] = useState(true);
  const [fsSupported, setFsSupported] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const segs = lesson.content!.segments;
  const { index, segment, local } = currentSegment(lesson, pb.time);

  useEffect(() => {
    setFsSupported(!!document.fullscreenEnabled);
    const onChange = () => setIsFs(document.fullscreenElement === frameRef.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFs = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void frameRef.current?.requestFullscreen?.();
  };

  const onKey = usePlayerKeys(pb, e => {
    if (e.key.toLowerCase() === 'f' && fsSupported) { toggleFs(); return true; }
    if (e.key.toLowerCase() === 'c') { setCaptions(c => !c); return true; }
    return false;
  });

  const lines = sentences(segment.narration);
  const line = lines[Math.min(lines.length - 1, Math.floor(local * lines.length))];
  const visiblePoints = Math.min(segment.points.length, 1 + Math.floor(local * segment.points.length * 1.15));

  return (
    <div ref={frameRef} tabIndex={0} onKeyDown={onKey} aria-label="Lesson video player (demonstration)" role="region"
      className={`group/player relative overflow-hidden bg-night text-white outline-none focus-visible:ring-2 focus-visible:ring-brand ${isFs ? 'flex h-full flex-col' : 'rounded-2xl shadow-lift md:rounded-3xl'}`}>
      {/* Stage */}
      <div className={`relative w-full overflow-hidden ${isFs ? 'flex-1' : 'aspect-[4/3] sm:aspect-video'}`}>
        <div className="hero-grid absolute inset-0 opacity-70" />
        <div className={`pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-gradient-to-br ${accentGradient} opacity-40 blur-3xl`} />
        <div className="absolute left-3 top-3 flex items-center gap-2 md:left-5 md:top-5">
          <span className="rounded-md bg-white/10 px-2 py-1 text-[9.5px] font-bold tracking-[.14em] text-white/70 ring-1 ring-white/15">DEMONSTRATION PLAYER</span>
        </div>
        <SegmentSlide key={index} segment={segment} index={index} total={segs.length} visiblePoints={visiblePoints} />
        {captions && (
          <div className="absolute inset-x-0 bottom-3 flex justify-center px-4 md:bottom-5">
            <p key={line} className="max-w-[720px] animate-fade-in rounded-lg bg-black/55 px-3 py-1.5 text-center text-[12px] leading-snug text-white/95 backdrop-blur md:text-[14px]">{line}</p>
          </div>
        )}
        {!pb.playing && !pb.ended && (
          <button onClick={pb.play} aria-label={pb.time > 0 ? 'Resume' : 'Play'} className="absolute inset-0 flex items-center justify-center bg-night/30 transition hover:bg-night/20">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-night shadow-2xl transition group-hover/player:scale-105 md:h-20 md:w-20">
              <Icon name="play" size={28} className="translate-x-0.5 fill-current" strokeWidth={1} />
            </span>
          </button>
        )}
        {pb.ended && (
          <div className="absolute inset-0 flex animate-fade-in flex-col items-center justify-center gap-4 bg-night/85 p-4 text-center backdrop-blur-sm">
            <span className="flex h-12 w-12 animate-pop items-center justify-center rounded-full bg-jade text-white"><Icon name="tick" size={22} strokeWidth={2.6} /></span>
            <div>
              <div className="font-display text-[22px] md:text-[28px]">You’ve reached the end of this class</div>
              <p className="mt-1 text-[12.5px] text-white/60">Check your understanding, or go deeper with the AI teacher.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">{onEndActions}</div>
            <button onClick={() => pb.seek(0)} className="text-[12px] font-semibold text-white/60 hover:text-white"><Icon name="refresh" size={12} className="mr-1 inline" />Replay</button>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="relative space-y-1.5 bg-gradient-to-b from-night to-[#0a0c24] px-3 pb-3 pt-2 md:px-5 md:pb-4">
        <SeekBar pb={pb} markers={segmentStarts(lesson)} label="Seek video" />
        <div className="flex items-center gap-1 md:gap-2">
          <PlayPause pb={pb} />
          <SkipButton pb={pb} seconds={-10} />
          <SkipButton pb={pb} seconds={10} />
          <VolumeControl pb={pb} />
          <TimeLabel pb={pb} />
          <span className="ml-2 hidden min-w-0 flex-1 truncate text-[12px] text-white/45 md:block">· {segment.title}</span>
          <span className="flex-1 md:hidden" />
          <button onClick={() => setCaptions(c => !c)} aria-pressed={captions} aria-label="Captions" className={`${controlButtonClass('dark')} ${captions ? 'text-saffron-400' : ''}`}><Icon name="captions" size={18} /></button>
          <SpeedMenu pb={pb} />
          {fsSupported && <button onClick={toggleFs} aria-label={isFs ? 'Exit full screen' : 'Full screen'} className={controlButtonClass('dark')}><Icon name={isFs ? 'shrink' : 'expand'} size={17} /></button>}
        </div>
      </div>
    </div>
  );
}

function SegmentSlide({ segment, index, total, visiblePoints }: { segment: LessonSegment; index: number; total: number; visiblePoints: number }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-start px-5 pb-12 pt-12 sm:justify-center sm:px-6 sm:pt-10 md:px-14 md:pb-16">
      <div className="animate-fade-up text-[10.5px] font-semibold uppercase tracking-[.18em] text-saffron-400 md:text-[12px]">Part {index + 1} of {total}</div>
      <h3 className="mt-1.5 max-w-[680px] animate-fade-up font-display text-[20px] leading-tight sm:text-[26px] md:mt-3 md:text-[36px]" style={{ animationDelay: '80ms' }}>{segment.title}</h3>
      <ul className="mt-3 hidden max-w-[620px] space-y-1.5 sm:block md:mt-6 md:space-y-2.5">
        {segment.points.slice(0, visiblePoints).map(p => (
          <li key={p} className="flex animate-fade-up items-start gap-2.5 text-[13px] text-white/80 md:text-[16px]">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-400" />{p}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function EndAction({ href, children, primary = false }: { href: string; children: React.ReactNode; primary?: boolean }) {
  const cls = `inline-flex h-10 items-center gap-2 rounded-xl px-4 text-[13px] font-semibold transition hover:-translate-y-px ${primary ? 'bg-white text-night' : 'border border-white/20 bg-white/5 text-white hover:bg-white/10'}`;
  // In-page anchors use a plain link so the browser fires `hashchange` (the workspace listens for it).
  if (href.startsWith('#')) return <a href={href} className={cls}>{children}</a>;
  return <Link href={href} className={cls}>{children}</Link>;
}

