'use client';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/icons';
import { clock, segmentStarts } from '@/lib/classes/meta';
import type { LessonWithContent, Subject } from '@/lib/classes/types';
import { PlayPause, SeekBar, SkipButton, SpeedMenu, TimeLabel, VolumeControl } from './controls';
import type { Playback } from './use-playback';
import { usePlayerKeys } from './video-player';

// ——— Audio lesson & podcast ———————————————————————————————————————————

/** Start time of each podcast line, proportional to its length. */
export function dialogueStarts(lesson: LessonWithContent, duration: number) {
  const lines = lesson.content!.dialogue!.lines;
  const weights = lines.map(l => l.text.split(/\s+/).length);
  const total = weights.reduce((a, b) => a + b, 0);
  let t = 0;
  return weights.map(w => { const s = t; t += (w / total) * duration; return s; });
}

export function AudioPlayer({ lesson, subject, pb, variant }: { lesson: LessonWithContent; subject: Subject; pb: Playback; variant: 'audio' | 'podcast' }) {
  const c = lesson.content!;
  const isPodcast = variant === 'podcast';
  const onKey = usePlayerKeys(pb);
  const bars = 56;
  const pct = pb.time / Math.max(1, pb.duration);

  return (
    <div tabIndex={0} onKeyDown={onKey} role="region" aria-label={`${isPodcast ? 'Podcast' : 'Audio lesson'} player (demonstration)`}
      className="overflow-hidden rounded-2xl border border-line bg-white shadow-card outline-none focus-visible:ring-2 focus-visible:ring-brand md:rounded-3xl">
      <div className="grid gap-5 p-5 md:grid-cols-[180px_minmax(0,1fr)] md:p-6">
        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-night text-white max-md:mx-auto max-md:w-40">
          <div className="hero-grid absolute inset-0" />
          <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-saffron/40 blur-2xl" />
          <div className="relative text-center">
            <Icon name={isPodcast ? 'mic' : 'headphones'} size={40} strokeWidth={1.3} className="mx-auto text-saffron-400" />
            <div className="mt-3 text-[10px] font-bold uppercase tracking-[.18em] text-white/60">{isPodcast ? 'Podcast' : 'Audio lesson'}</div>
            <div className="mt-0.5 text-[11px] text-white/45">{subject.shortName}</div>
          </div>
        </div>
        <div className="flex min-w-0 flex-col">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="eyebrow">{isPodcast ? c.dialogue!.title : 'Narrated lesson'}</div>
              <h2 className="mt-1 text-[18px] font-semibold leading-snug text-ink md:text-[20px]">{lesson.title}</h2>
              {isPodcast && <p className="mt-1 text-[12.5px] text-muted">With {c.dialogue!.host} and {c.dialogue!.guest}</p>}
            </div>
            <span className="shrink-0 rounded-md bg-saffron-50 px-2 py-1 text-[9.5px] font-bold tracking-[.12em] text-saffron-600 ring-1 ring-saffron-100">DEMO AUDIO</span>
          </div>

          {/* Waveform (decorative) */}
          <div className="mt-5 flex h-12 items-center gap-[3px]" aria-hidden="true">
            {Array.from({ length: bars }, (_, i) => {
              const h = 20 + Math.abs(Math.sin(i * 1.7) * 55 + Math.sin(i * 0.45) * 25);
              const on = i / bars <= pct;
              return <span key={i} className={`w-full rounded-full transition-colors duration-300 ${on ? 'bg-brand' : 'bg-[#e6e3db]'} ${pb.playing && on && i / bars > pct - 0.04 ? 'animate-pulse' : ''}`} style={{ height: `${Math.min(100, h)}%` }} />;
            })}
          </div>
          <div className="mt-2"><SeekBar pb={pb} tone="light" markers={isPodcast ? [] : segmentStarts(lesson)} label="Seek audio" /></div>
          <div className="mt-2 flex items-center gap-1.5">
            <SkipButton pb={pb} seconds={-15} tone="light" />
            <PlayPause pb={pb} tone="light" />
            <SkipButton pb={pb} seconds={15} tone="light" />
            <span className="ml-1"><TimeLabel pb={pb} tone="light" /></span>
            <span className="flex-1" />
            <VolumeControl pb={pb} tone="light" />
            <SpeedMenu pb={pb} tone="light" />
          </div>
        </div>
      </div>
      <p className="border-t border-line bg-canvas/50 px-5 py-2.5 text-[11.5px] text-muted md:px-6">No audio file is connected yet. Playback is simulated so you can follow the transcript at your own pace.</p>
    </div>
  );
}

export function Transcript({ lesson, pb, variant }: { lesson: LessonWithContent; pb: Playback; variant: 'audio' | 'podcast' }) {
  const c = lesson.content!;
  const listRef = useRef<HTMLOListElement>(null);
  const items = variant === 'podcast'
    ? c.dialogue!.lines.map((l, i) => ({ key: i, start: dialogueStarts(lesson, pb.duration)[i], who: l.speaker === 'host' ? c.dialogue!.host : c.dialogue!.guest, host: l.speaker === 'host', text: l.text, title: undefined as string | undefined }))
    : c.segments.map((s, i) => ({ key: i, start: segmentStarts(lesson)[i], who: undefined as string | undefined, host: false, text: s.narration, title: s.title }));
  let active = 0;
  items.forEach((it, i) => { if (pb.time >= it.start) active = i; });

  useEffect(() => {
    if (!pb.playing) return;
    const el = listRef.current?.querySelector<HTMLElement>(`[data-i="${active}"]`);
    const box = listRef.current;
    if (el && box) box.scrollTo({ top: el.offsetTop - box.offsetTop - 12, behavior: 'smooth' });
  }, [active, pb.playing]);

  return (
    <section aria-labelledby="transcript-title" className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <h3 id="transcript-title" className="text-[14px] font-semibold">Transcript</h3>
        <span className="text-[11.5px] text-subtle">Select a passage to jump to it</span>
      </div>
      <ol ref={listRef} className="max-h-[340px] space-y-1 overflow-y-auto p-2">
        {items.map((it, i) => (
          <li key={it.key} data-i={i}>
            <button onClick={() => pb.seek(it.start + 0.01)} aria-current={i === active ? 'true' : undefined}
              className={`w-full rounded-xl px-3 py-2.5 text-left transition ${i === active ? 'bg-brand-50' : 'hover:bg-canvas'}`}>
              <span className="flex items-center gap-2 text-[11px] font-semibold">
                <span className="tabular-nums text-subtle">{clock(it.start)}</span>
                {it.title && <span className={i === active ? 'text-brand' : 'text-muted'}>{it.title}</span>}
                {it.who && <span className={it.host ? 'text-muted' : 'text-saffron-600'}>{it.who}</span>}
              </span>
              <span className={`mt-1 block text-[13.5px] leading-relaxed ${i === active ? 'text-ink' : 'text-muted'}`}>{it.text}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

// ——— Animated explanation (storyboard) ——————————————————————————————————
export const SCENE_SECONDS = 45;

export function AnimationPlayer({ lesson, pb }: { lesson: LessonWithContent; pb: Playback }) {
  const scenes = lesson.content!.scenes!;
  const index = Math.min(scenes.length - 1, Math.floor(pb.time / SCENE_SECONDS));
  const scene = scenes[index];
  const onKey = usePlayerKeys(pb);

  return (
    <div tabIndex={0} onKeyDown={onKey} role="region" aria-label="Animated explanation (storyboard preview)"
      className="overflow-hidden rounded-2xl border border-line bg-white shadow-card outline-none focus-visible:ring-2 focus-visible:ring-brand md:rounded-3xl">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#fbfaf6] sm:aspect-video" style={{ backgroundImage: 'radial-gradient(#e3dfd4 1px, transparent 1px)', backgroundSize: '18px 18px' }}>
        <div className="absolute left-3 top-3 flex items-center gap-2 md:left-5 md:top-5">
          <span className="rounded-md bg-white px-2 py-1 text-[9.5px] font-bold tracking-[.14em] text-saffron-600 ring-1 ring-saffron-100">STORYBOARD PREVIEW</span>
          <span className="hidden text-[11px] text-subtle sm:inline">Animation not yet produced</span>
        </div>
        <div key={index} className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-4 pt-8 md:gap-8 md:px-10">
          <div className="animate-fade-up text-center">
            <div className="text-[10.5px] font-semibold uppercase tracking-[.18em] text-brand">Scene {index + 1} of {scenes.length}</div>
            <h3 className="mt-1 font-display text-[20px] leading-tight text-ink md:text-[30px]">{scene.title}</h3>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
            {scene.diagram.map((d, i) => (
              <div key={d.label} className="flex animate-fade-up items-center gap-2 md:gap-3" style={{ animationDelay: `${200 + i * 260}ms` }}>
                {i > 0 && <Icon name="arrow" size={18} className="text-subtle" />}
                <div className="rounded-xl border border-line bg-white px-3 py-2 text-center shadow-card md:px-4 md:py-3">
                  <div className="text-[12.5px] font-semibold text-ink md:text-[14px]">{d.label}</div>
                  {d.note && <div className="mt-0.5 text-[10.5px] text-muted md:text-[11.5px]">{d.note}</div>}
                </div>
              </div>
            ))}
          </div>
          <p className="max-w-[560px] animate-fade-in text-center text-[12.5px] leading-relaxed text-muted md:text-[14px]" style={{ animationDelay: '500ms' }}>{scene.caption}</p>
        </div>
        {!pb.playing && pb.time === 0 && (
          <button onClick={pb.play} aria-label="Play storyboard" className="absolute inset-0 flex items-center justify-center bg-white/10">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white shadow-glow"><Icon name="play" size={26} className="translate-x-0.5 fill-current" strokeWidth={1} /></span>
          </button>
        )}
      </div>
      <div className="space-y-1.5 border-t border-line px-3 pb-3 pt-2 md:px-5">
        <SeekBar pb={pb} tone="light" markers={scenes.map((_, i) => i * SCENE_SECONDS)} label="Seek storyboard" />
        <div className="flex items-center gap-1.5">
          <button onClick={() => pb.seek(Math.max(0, (index - 1) * SCENE_SECONDS))} disabled={index === 0} aria-label="Previous scene" className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition hover:bg-canvas hover:text-ink disabled:opacity-30"><Icon name="prev" size={16} /></button>
          <PlayPause pb={pb} tone="light" />
          <button onClick={() => pb.seek(Math.min(pb.duration, (index + 1) * SCENE_SECONDS))} disabled={index === scenes.length - 1} aria-label="Next scene" className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition hover:bg-canvas hover:text-ink disabled:opacity-30"><Icon name="next" size={16} /></button>
          <span className="ml-1"><TimeLabel pb={pb} tone="light" /></span>
          <span className="flex-1" />
          <SpeedMenu pb={pb} tone="light" />
        </div>
      </div>
    </div>
  );
}

// ——— Educational story ————————————————————————————————————————————————
export function StoryReader({ lesson, part, setPart, finished, onFinish }: { lesson: LessonWithContent; part: number; setPart: (n: number) => void; finished: boolean; onFinish: () => void }) {
  const story = lesson.content!.story!;
  const p = story.parts[part];
  const last = part === story.parts.length - 1;
  const ref = useRef<HTMLElement>(null);
  const go = (n: number) => { setPart(n); ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

  return (
    <article ref={ref} aria-labelledby="story-title" className="scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-[#fffdf8] shadow-card md:rounded-3xl">
      <div className="border-b border-line/70 px-6 py-5 md:px-12 md:py-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="eyebrow">Educational story</div>
          <span className="text-[11px] text-subtle">An imagined narrative built on real history and concepts</span>
        </div>
        <h2 id="story-title" className="mt-2 font-display text-[26px] font-medium leading-tight tracking-[-.01em] md:text-[34px]">{story.title}</h2>
        <div className="mt-4 flex gap-1.5" aria-hidden="true">
          {story.parts.map((_, i) => <span key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= part ? 'bg-saffron' : 'bg-[#ece8dd]'}`} />)}
        </div>
      </div>
      <div key={part} className="animate-fade-in px-6 py-7 md:px-12 md:py-10">
        <div className="text-[11.5px] font-semibold uppercase tracking-[.14em] text-saffron-600">Part {part + 1} of {story.parts.length}</div>
        <h3 className="mt-1 font-display text-[21px] leading-snug md:text-[24px]">{p.title}</h3>
        <p className="mt-4 max-w-[62ch] font-display text-[17px] leading-[1.75] text-ink/90 md:text-[18.5px]">{p.text}</p>
        <aside className="mt-7 flex max-w-[62ch] items-start gap-3 rounded-xl border border-brand-100 bg-brand-50/60 px-4 py-3">
          <Icon name="lightbulb" size={18} className="mt-0.5 shrink-0 text-brand" />
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[.12em] text-brand">Concept in this part</div>
            <div className="mt-0.5 text-[13.5px] font-semibold text-ink">{p.concept}</div>
          </div>
        </aside>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-line/70 px-6 py-4 md:px-12">
        <button onClick={() => go(part - 1)} disabled={part === 0} className="btn-ghost h-10 disabled:pointer-events-none disabled:opacity-40"><Icon name="back" size={15} /> Previous</button>
        {last ? (
          <button onClick={onFinish} disabled={finished} className="btn-primary h-10 disabled:bg-jade disabled:shadow-none">
            <Icon name="tick" size={15} strokeWidth={2.4} /> {finished ? 'Story complete' : 'Finish story'}
          </button>
        ) : (
          <button onClick={() => go(part + 1)} className="btn-primary h-10">Continue reading <Icon name="arrow" size={15} /></button>
        )}
      </div>
    </article>
  );
}

// ——— Memory technique / educational music ——————————————————————————————
export function MemoryCard({ lesson, practised, onPractised }: { lesson: LessonWithContent; practised: boolean; onPractised: () => void }) {
  const m = lesson.content!.memory!;
  const [recall, setRecall] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]);
  const split = (line: string) => { const i = line.indexOf(' — '); return i > 0 ? [line.slice(0, i), line.slice(i + 3)] : [line, '']; };

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-card md:rounded-3xl">
      <div className="relative overflow-hidden bg-gradient-to-br from-night via-night-2 to-night-3 px-6 py-8 text-white md:px-10 md:py-10">
        <div className="hero-grid absolute inset-0" />
        <div className="relative">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.16em] text-white/50"><Icon name="music" size={14} className="text-saffron-400" /> {m.technique}</div>
          <div className="mt-3 font-display text-[34px] font-medium tracking-[.02em] text-saffron-400 md:text-[48px]">{m.device}</div>
          <p className="mt-2 max-w-[560px] text-[13.5px] leading-relaxed text-white/65">{m.explanation}</p>
        </div>
      </div>
      <div className="p-5 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-[14px] font-semibold">The lines</h3>
          <button onClick={() => { setRecall(r => !r); setRevealed([]); }} aria-pressed={recall} className={`h-8 rounded-full px-3.5 text-[12px] font-semibold transition ${recall ? 'bg-ink text-white' : 'bg-canvas text-muted ring-1 ring-line hover:text-ink'}`}>
            {recall ? 'Show all' : 'Practise recall'}
          </button>
        </div>
        <ol className="mt-4 space-y-3">
          {m.lines.map((line, i) => {
            const [cue, answer] = split(line);
            const hidden = recall && answer && !revealed.includes(i);
            return (
              <li key={line} className="rounded-xl border border-line px-4 py-3.5">
                <div className="font-display text-[17px] leading-snug text-ink md:text-[19px]">{cue}</div>
                {answer && (hidden ? (
                  <button onClick={() => setRevealed(r => [...r, i])} className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-canvas px-2.5 py-1 text-[12px] font-semibold text-brand hover:bg-brand-50">
                    <Icon name="help" size={13} /> Recall, then reveal
                  </button>
                ) : <div className="mt-1.5 animate-fade-in text-[13px] text-muted">{answer}</div>)}
              </li>
            );
          })}
        </ol>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p className="flex items-center gap-2 text-[11.5px] text-muted"><Icon name="info" size={14} className="text-saffron-600" /> A sung, rhythmic version is planned. No audio has been produced yet.</p>
          <button onClick={onPractised} disabled={practised} className="btn-primary h-10 disabled:bg-jade disabled:shadow-none">
            <Icon name="tick" size={15} strokeWidth={2.4} /> {practised ? 'Practised' : 'Mark as practised'}
          </button>
        </div>
      </div>
    </div>
  );
}

