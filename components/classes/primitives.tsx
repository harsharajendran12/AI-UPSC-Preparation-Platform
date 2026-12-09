import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/icons';
import { accentStyles } from '@/lib/modules';
import { formats } from '@/lib/classes/meta';
import type { FormatId, Subject } from '@/lib/classes/types';

export type Crumb = { label: string; href?: string };

/** In-page breadcrumbs: AI Classes › Subject › Chapter › Lesson. Collapses to a back link on small screens. */
export function Breadcrumbs({ items, className = '' }: { items: Crumb[]; className?: string }) {
  const parent = [...items].reverse().find(c => c.href);
  return (
    <nav aria-label="Breadcrumb" className={`text-[12.5px] ${className}`}>
      {parent && (
        <Link href={parent.href!} className="group inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-brand sm:hidden">
          <Icon name="back" size={14} className="transition-transform group-hover:-translate-x-0.5" /> {parent.label}
        </Link>
      )}
      <ol className="hidden flex-wrap items-center gap-1.5 sm:flex">
        {items.map((c, i) => (
          <li key={`${c.label}-${i}`} className="flex min-w-0 items-center gap-1.5">
            {i > 0 && <Icon name="chevron" size={13} className="shrink-0 text-subtle" />}
            {c.href ? (
              <Link href={c.href} className="truncate font-medium text-muted transition-colors hover:text-brand">{c.label}</Link>
            ) : (
              <span aria-current="page" className="truncate font-semibold text-ink">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SubjectGlyph({ subject, size = 'md' }: { subject: Subject; size?: 'xs' | 'sm' | 'md' | 'lg' }) {
  const a = accentStyles[subject.accent];
  const dims = size === 'lg' ? 'h-14 w-14 rounded-2xl' : size === 'sm' ? 'h-8 w-8 rounded-lg' : size === 'xs' ? 'h-5 w-5 rounded' : 'h-11 w-11 rounded-xl';
  const icon = size === 'lg' ? 26 : size === 'sm' ? 15 : size === 'xs' ? 11 : 20;
  return <span className={`flex shrink-0 items-center justify-center ${dims} ${a.soft} ${a.text}`}><Icon name={subject.icon} size={icon} /></span>;
}

export function FormatIcons({ ids, className = '' }: { ids: FormatId[]; className?: string }) {
  if (!ids.length) return null;
  return (
    <span className={`inline-flex items-center gap-1 ${className}`} aria-label={`Formats: ${ids.map(f => formats[f].label).join(', ')}`}>
      {ids.map(f => (
        <span key={f} title={formats[f].label} className="flex h-6 w-6 items-center justify-center rounded-md bg-canvas text-muted ring-1 ring-line/70">
          <Icon name={formats[f].icon} size={13} />
        </span>
      ))}
    </span>
  );
}

/** Honest labelling for sample content and simulated behaviour. */
export function DemoNote({ children, tone = 'light', className = '' }: { children: ReactNode; tone?: 'light' | 'dark'; className?: string }) {
  return (
    <p className={`flex items-start gap-2 text-[11.5px] leading-relaxed ${tone === 'dark' ? 'text-white/55' : 'text-muted'} ${className}`}>
      <Icon name="info" size={14} className={`mt-px shrink-0 ${tone === 'dark' ? 'text-saffron-400' : 'text-saffron-600'}`} />
      <span>{children}</span>
    </p>
  );
}

export function Tag({ children, className = 'bg-canvas text-muted ring-line' }: { children: ReactNode; className?: string }) {
  return <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10.5px] font-semibold ring-1 ${className}`}>{children}</span>;
}

export function SampleTag({ label = 'Sample' }: { label?: string }) {
  return <Tag className="bg-saffron-50 text-saffron-600 ring-saffron-100 uppercase tracking-[.08em]">{label}</Tag>;
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-4 py-6 md:px-8 md:py-8 ${className}`}>{children}</div>;
}
