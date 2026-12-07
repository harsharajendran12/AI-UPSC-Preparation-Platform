import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import { Icon } from './icons';

/** Staggered entrance delay for animate-* classes. */
export const stagger = (i: number, step = 70, base = 0): CSSProperties => ({ animationDelay: `${base + i * step}ms` });

export function SectionHeader({ eyebrow, title, href, linkLabel, aside }: { eyebrow: string; title: string; href?: string; linkLabel?: string; aside?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-line px-5 py-4 md:px-6">
      <div className="min-w-0">
        <div className="eyebrow">{eyebrow}</div>
        <h2 className="mt-1 text-[16px] font-semibold tracking-[-.01em] text-ink">{title}</h2>
      </div>
      {aside}
      {href && (
        <Link href={href} className="group inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold text-brand">
          {linkLabel}
          <Icon name="arrow" size={14} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export function ProgressBar({ value, className = 'bg-brand', delay = 0, track = 'bg-[#efede7]', height = 'h-1.5' }: { value: number; className?: string; delay?: number; track?: string; height?: string }) {
  return (
    <div className={`${height} w-full overflow-hidden rounded-full ${track}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className={`h-full origin-left animate-grow-x rounded-full ${className}`} style={{ width: `${value}%`, animationDelay: `${delay}ms` }} />
    </div>
  );
}

export function ProgressRing({ value, size = 56, stroke = 5, className = 'text-brand', track = 'text-[#efede7]', children, delay = 0 }: { value: number; size?: number; stroke?: number; className?: string; track?: string; children?: ReactNode; delay?: number }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} className={track} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round"
          className={`animate-ring ${className}`}
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value / 100)}
          style={{ ['--ring-c' as string]: c, animationDelay: `${delay}ms` }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

export function DemoBadge({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`chip text-[10px] tracking-[.08em] ${dark ? 'bg-white/10 text-white/70 ring-1 ring-white/15' : 'bg-saffron-50 text-saffron-600 ring-1 ring-saffron-100'}`}>
      PREVIEW
    </span>
  );
}
