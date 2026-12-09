'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Playback controller shared by every time-based player.
 *
 * No media files are connected in this phase, so the clock is simulated with
 * requestAnimationFrame. When real media arrives, an adapter around an
 * HTMLMediaElement can return this same `Playback` shape and the player UI stays unchanged.
 */
export type Playback = {
  time: number;
  duration: number;
  playing: boolean;
  ended: boolean;
  rate: number;
  volume: number;
  muted: boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  seek: (t: number) => void;
  skip: (delta: number) => void;
  setRate: (r: number) => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
};

export const playbackRates = [0.75, 1, 1.25, 1.5, 2];

type Options = {
  duration: number;
  initialTime?: number;
  /** Called periodically and on pause/seek/unmount with the position and real seconds spent since the last save. */
  onSave?: (time: number, secondsSpent: number) => void;
  saveEvery?: number;
};

export function useSimulatedPlayback({ duration, initialTime = 0, onSave, saveEvery = 5 }: Options): Playback {
  const [time, setTime] = useState(() => Math.min(initialTime, duration));
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);

  const timeRef = useRef(time);
  const rateRef = useRef(rate);
  const saveRef = useRef(onSave);
  const spentRef = useRef(0);
  const lastSaveRef = useRef(time);
  const dirtyRef = useRef(false);
  saveRef.current = onSave;
  rateRef.current = rate;

  const flush = useCallback(() => {
    if (!dirtyRef.current) return;
    dirtyRef.current = false;
    lastSaveRef.current = timeRef.current;
    const spent = spentRef.current;
    spentRef.current = 0;
    saveRef.current?.(timeRef.current, spent);
  }, []);

  const setBoth = (t: number) => { timeRef.current = t; setTime(t); };

  // The clock.
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.25, (now - last) / 1000);
      last = now;
      spentRef.current += dt;
      const next = Math.min(duration, timeRef.current + dt * rateRef.current);
      setBoth(next);
      dirtyRef.current = true;
      if (next >= duration) { setPlaying(false); flush(); return; }
      if (Math.abs(next - lastSaveRef.current) >= saveEvery * rateRef.current) flush();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, duration, saveEvery, flush]);

  // Save when the tab is hidden and when the player unmounts.
  useEffect(() => {
    const onHide = () => { if (document.visibilityState === 'hidden') flush(); };
    document.addEventListener('visibilitychange', onHide);
    return () => { document.removeEventListener('visibilitychange', onHide); flush(); };
  }, [flush]);

  const play = useCallback(() => {
    if (timeRef.current >= duration) setBoth(0);
    setPlaying(true);
  }, [duration]);
  const pause = useCallback(() => { setPlaying(false); flush(); }, [flush]);
  const seek = useCallback((t: number) => { setBoth(Math.max(0, Math.min(duration, t))); dirtyRef.current = true; flush(); }, [duration, flush]);

  return {
    time, duration, playing, ended: time >= duration, rate, volume, muted,
    play, pause,
    toggle: () => (playing ? pause() : play()),
    seek,
    skip: (delta: number) => seek(timeRef.current + delta),
    setRate,
    setVolume: (v: number) => { setVolume(v); if (v > 0) setMuted(false); },
    toggleMute: () => setMuted(m => !m),
  };
}
