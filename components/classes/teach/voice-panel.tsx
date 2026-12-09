'use client';
import { Icon } from '@/components/icons';

/**
 * Prepared voice controls. Speech recognition and synthesis are not connected,
 * so every control is visibly unavailable — the microphone is never requested.
 */
export function VoicePanel() {
  return (
    <section aria-labelledby="voice-title" className="rounded-2xl border border-line bg-white p-4">
      <div className="flex items-center justify-between">
        <h3 id="voice-title" className="text-[12px] font-semibold uppercase tracking-[.12em] text-subtle">Voice</h3>
        <span className="rounded-md bg-canvas px-1.5 py-0.5 text-[10px] font-bold tracking-[.08em] text-subtle ring-1 ring-line">NOT CONNECTED</span>
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-xl bg-canvas px-3 py-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-subtle ring-1 ring-line"><Icon name="micOff" size={15} /></span>
        <div className="min-w-0 text-[12px]">
          <div className="font-semibold text-ink">Microphone off</div>
          <div className="text-muted">No audio is recorded or sent</div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button disabled className="flex h-9 items-center justify-center gap-1.5 rounded-lg border border-line text-[12px] font-semibold text-subtle disabled:cursor-not-allowed"><Icon name="mic" size={14} /> Start speaking</button>
        <button disabled className="flex h-9 items-center justify-center gap-1.5 rounded-lg border border-line text-[12px] font-semibold text-subtle disabled:cursor-not-allowed"><Icon name="stop" size={13} /> Stop</button>
      </div>
      <label className="mt-3 flex cursor-not-allowed items-center justify-between gap-3 text-[12px] text-subtle">
        <span className="flex items-center gap-2"><Icon name="volume" size={15} /> Read responses aloud</span>
        <span className="relative h-5 w-9 rounded-full bg-[#e6e3db]"><span className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow" /></span>
        <input type="checkbox" disabled className="sr-only" aria-label="Read responses aloud (unavailable)" />
      </label>
      <p className="mt-3 text-[11.5px] leading-relaxed text-muted">Spoken questions and teacher audio will be available once voice services are connected.</p>
    </section>
  );
}
