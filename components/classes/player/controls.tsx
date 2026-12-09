'use client';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/icons';
import { clock } from '@/lib/classes/meta';
import { playbackRates, type Playback } from './use-playback';

type Tone = 'dark' | 'light';

const btn = (tone: Tone) =>
  `flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${tone === 'dark' ? 'text-white/85 hover:bg-white/10 hover:text-white' : 'text-muted hover:bg-canvas hover:text-ink'}`;

export function PlayPause({ pb, tone = 'dark', size = 'md' }: { pb: Playback; tone?: Tone; size?: 'md' | 'lg' }) {
  const lg = size === 'lg';
  return (
    <button onClick={pb.toggle} aria-label={pb.playing ? 'Pause' : 'Play'}
      className={`flex shrink-0 items-center justify-center rounded-full transition hover:scale-105 ${lg ? 'h-14 w-14' : 'h-10 w-10'} ${tone === 'dark' ? 'bg-white text-night' : 'bg-brand text-white shadow-glow'}`}>
      <Icon name={pb.playing ? 'pause' : 'play'} size={lg ? 22 : 17} className={pb.playing ? 'fill-current' : 'translate-x-px fill-current'} strokeWidth={1.2} />
    </button>
  );
}

export function SkipButton({ pb, seconds, tone = 'dark' }: { pb: Playback; seconds: number; tone?: Tone }) {
  return (
    <button onClick={() => pb.skip(seconds)} aria-label={`${seconds < 0 ? 'Back' : 'Forward'} ${Math.abs(seconds)} seconds`} className={`${btn(tone)} relative`}>
      <Icon name={seconds < 0 ? 'rewind' : 'forward'} size={18} />
      <span className="absolute text-[7.5px] font-bold">{Math.abs(seconds)}</span>
    </button>
  );
}

export function TimeLabel({ pb, tone = 'dark' }: { pb: Playback; tone?: Tone }) {
  return (
    <span className={`shrink-0 text-[12px] font-medium tabular-nums ${tone === 'dark' ? 'text-white/75' : 'text-muted'}`}>
      {clock(pb.time)} <span className="opacity-50">/ {clock(pb.duration)}</span>
    </span>
  );
}

/** Seek bar with optional chapter markers. A native range input sits on top for keyboard and screen reader access. */
export function SeekBar({ pb, markers = [], tone = 'dark', label = 'Seek' }: { pb: Playback; markers?: number[]; tone?: Tone; label?: string }) {
  const pct = (pb.time / Math.max(1, pb.duration)) * 100;
  return (
    <div className="group relative flex h-5 w-full items-center">
      <div className={`relative h-1.5 w-full overflow-hidden rounded-full transition-[height] group-hover:h-2 ${tone === 'dark' ? 'bg-white/20' : 'bg-[#e9e6df]'}`}>
        <div className={`absolute inset-y-0 left-0 rounded-full ${tone === 'dark' ? 'bg-saffron-400' : 'bg-brand'}`} style={{ width: `${pct}%` }} />
        {markers.filter(m => m > 0).map(m => (
          <span key={m} className={`absolute inset-y-0 w-[3px] ${tone === 'dark' ? 'bg-night/70' : 'bg-white'}`} style={{ left: `${(m / pb.duration) * 100}%` }} />
        ))}
      </div>
      <span className={`pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 rounded-full shadow transition-transform group-hover:scale-110 ${tone === 'dark' ? 'bg-white' : 'bg-brand ring-2 ring-white'}`} style={{ left: `${pct}%` }} />
      <input type="range" min={0} max={pb.duration} step={1} value={Math.floor(pb.time)} onChange={e => pb.seek(Number(e.target.value))}
        aria-label={label} aria-valuetext={`${clock(pb.time)} of ${clock(pb.duration)}`}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
    </div>
  );
}

export function SpeedMenu({ pb, tone = 'dark' }: { pb: Playback; tone?: Tone }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc); };
  }, [open]);
  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen(o => !o)} aria-haspopup="menu" aria-expanded={open} aria-label={`Playback speed ${pb.rate}×`}
        className={`h-9 min-w-[46px] rounded-lg px-2 text-[12px] font-bold tabular-nums transition ${tone === 'dark' ? 'text-white/85 hover:bg-white/10' : 'text-muted ring-1 ring-line hover:text-ink'}`}>
        {pb.rate}×
      </button>
      {open && (
        <div role="menu" className="absolute bottom-11 right-0 z-20 w-28 animate-scale-in overflow-hidden rounded-xl border border-line bg-white py-1 text-ink shadow-2xl">
          {playbackRates.map(r => (
            <button key={r} role="menuitemradio" aria-checked={pb.rate === r} onClick={() => { pb.setRate(r); setOpen(false); }}
              className={`flex w-full items-center justify-between px-3 py-1.5 text-left text-[12.5px] hover:bg-canvas ${pb.rate === r ? 'font-semibold text-brand' : ''}`}>
              {r === 1 ? 'Normal' : `${r}×`}{pb.rate === r && <Icon name="tick" size={13} strokeWidth={2.4} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function VolumeControl({ pb, tone = 'dark' }: { pb: Playback; tone?: Tone }) {
  const silent = pb.muted || pb.volume === 0;
  return (
    <div className="group/vol hidden items-center sm:flex">
      <button onClick={pb.toggleMute} aria-label={silent ? 'Unmute' : 'Mute'} className={btn(tone)}><Icon name={silent ? 'mute' : 'volume'} size={18} /></button>
      <input type="range" min={0} max={1} step={0.05} value={pb.muted ? 0 : pb.volume} onChange={e => pb.setVolume(Number(e.target.value))} aria-label="Volume"
        className={`h-1 w-0 cursor-pointer opacity-0 transition-all duration-200 focus:w-20 focus:opacity-100 group-hover/vol:w-20 group-hover/vol:opacity-100 ${tone === 'dark' ? 'accent-white' : 'accent-brand'}`} />
    </div>
  );
}

export { btn as controlButtonClass };
