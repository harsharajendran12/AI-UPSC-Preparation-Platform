'use client';
import { useEffect, useState } from 'react';

/** Counts up from 0 to `value` with an ease-out curve. Shows the final value straight away if the user prefers reduced motion. */
export function AnimatedNumber({ value, decimals = 0, duration = 1200, delay = 0, suffix = '' }: { value: number; decimals?: number; duration?: number; delay?: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    let start: number | null = null;
    const tick = (now: number) => {
      start ??= now + delay;
      const t = Math.min(Math.max((now - start) / duration, 0), 1);
      setDisplay(value * (1 - Math.pow(1 - t, 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration, delay]);

  return <span className="tabular-nums">{display.toFixed(decimals)}{suffix}</span>;
}
