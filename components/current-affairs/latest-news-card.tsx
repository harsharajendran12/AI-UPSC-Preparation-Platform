'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/icons';
import { SectionHeader, stagger } from '@/components/ui';
import { categoryById } from '@/lib/current-affairs/categories';
import { formatRelative } from '@/lib/current-affairs/dates';
import type { NewsDay, Story } from '@/lib/current-affairs/types';

/** The dashboard's view of the news: the three most relevant live stories. */
export function LatestNewsCard() {
  const [stories, setStories] = useState<Story[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    fetch('/api/current-affairs?limit=3')
      .then(res => (res.ok ? res.json() as Promise<NewsDay> : Promise.reject()))
      .then(day => { if (live) setStories(day.stories); })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, []);

  return (
    <section className="card animate-fade-up" style={stagger(0, 0, 420)}>
      <SectionHeader eyebrow="The bigger picture" title="In the news, in context" href="/current-affairs" linkLabel="All stories" />
      <ul className="divide-y divide-line/70 px-3 py-2" aria-busy={stories === null && !failed}>
        {stories === null && !failed && Array.from({ length: 3 }, (_, i) => (
          <li key={i} className="space-y-2 px-3 py-4">
            <div className="h-3 w-32 animate-pulse rounded bg-canvas" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-canvas" />
          </li>
        ))}
        {(failed || stories?.length === 0) && (
          <li className="px-3 py-6 text-[13px] text-muted">
            The news could not be loaded right now. <Link href="/current-affairs" className="font-semibold text-brand">Open Current Affairs</Link>
          </li>
        )}
        {stories?.map(s => {
          const cat = categoryById[s.categories[0]];
          return (
            <li key={s.id}>
              <Link href="/current-affairs" className="group flex items-center gap-4 rounded-xl px-3 py-3.5 transition-colors hover:bg-canvas">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className={`chip py-0.5 ${cat.chip}`}>{cat.label}</span>
                    <span className="truncate font-semibold text-subtle">{s.papers.filter(p => p !== 'Prelims')[0] ?? s.papers[0]} · {s.source} · {formatRelative(s.publishedAt)}</span>
                  </div>
                  <h3 className="mt-1.5 text-[14px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand">{s.title}</h3>
                </div>
                <Icon name="arrow" size={16} className="shrink-0 text-subtle transition-all group-hover:translate-x-1 group-hover:text-brand" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
