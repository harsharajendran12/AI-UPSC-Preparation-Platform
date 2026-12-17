import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { Icon } from '@/components/icons';
import { DayPicker } from '@/components/current-affairs/day-picker';
import { NewsBoard } from '@/components/current-affairs/news-board';
import { sourceKinds } from '@/lib/current-affairs/categories';
import { EARLIEST_DATE, formatLong, isValidDate, todayIST } from '@/lib/current-affairs/dates';
import { getNewsDay } from '@/lib/current-affairs/news';
import { activeFeeds } from '@/lib/current-affairs/sources';

export const metadata: Metadata = { title: 'Current Affairs · Sutra' };

export default async function CurrentAffairsPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const { date: raw } = await searchParams;
  const today = todayIST();
  // A missing, malformed or future date shows the latest news.
  const date = typeof raw === 'string' && isValidDate(raw) && raw >= EARLIEST_DATE && raw <= today ? raw : null;
  const feeds = activeFeeds();
  const outlets = new Set([...feeds.direct, ...feeds.search].map(f => f.name.split(' · ')[0])).size;

  return (
    <div className="mx-auto max-w-[1400px] space-y-6 px-4 py-6 md:px-8 md:py-8">
      <header className="flex animate-fade-up flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="eyebrow">Current Affairs</div>
          <h1 className="mt-2 font-display text-[34px] font-medium leading-[1.05] tracking-[-.025em] text-ink md:text-[46px]">
            {date === null ? <>The latest, <em className="text-brand">in context.</em></> : formatLong(date)}
          </h1>
          <p className="mt-3 max-w-[680px] text-[14.5px] leading-relaxed text-muted">
            {date === null
              ? 'Live news from newspapers, government press releases, Parliament, regulators and specialist outlets, sorted by the UPSC syllabus. It refreshes through the day.'
              : 'Everything examination-relevant published on this day, from newspapers and from official sources that rarely reach the front page.'}
          </p>
        </div>
        <Link href="/current-affairs/resources" className="btn-ghost shrink-0 self-start md:self-auto">
          <Icon name="book" size={15} /> Study resources
        </Link>
      </header>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-start">
        <aside className="space-y-4 lg:sticky lg:top-24">
          <DayPicker date={date} today={today} />

          <section className="card hidden p-4 md:p-5 lg:block">
            <div className="eyebrow">Where the news comes from</div>
            <p className="mt-2 text-[12px] leading-relaxed text-muted">
              {outlets}+ sources, and through news search, thousands of outlets. Stories carried by several outlets appear once, and every story found is kept in the archive for its day.
            </p>
            <ul className="mt-3 space-y-2.5">
              {sourceKinds.map(k => (
                <li key={k.id} className="flex gap-2.5">
                  <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${k.id === 'official' ? 'bg-jade' : k.id === 'analysis' ? 'bg-saffron' : k.id === 'upsc' ? 'bg-brand' : 'bg-subtle'}`} />
                  <span>
                    <span className="block text-[12.5px] font-semibold text-ink">{k.label}</span>
                    <span className="block text-[11.5px] leading-snug text-muted">{k.note}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/current-affairs/resources" className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand">
              Magazines, reports and primary sources <Icon name="arrow" size={13} />
            </Link>
          </section>
        </aside>

        <Suspense key={date ?? 'latest'} fallback={<FeedSkeleton />}>
          <Feed date={date} />
        </Suspense>
      </div>
    </div>
  );
}

async function Feed({ date }: { date: string | null }) {
  const day = await getNewsDay(date);
  return <NewsBoard day={day} />;
}

function FeedSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Gathering the news">
      <div className="flex items-center gap-2 text-[12px] text-muted">
        <Icon name="refresh" size={14} className="animate-spin text-brand" /> Gathering news from every source…
      </div>
      <div className="card h-[132px] animate-pulse bg-white/60" />
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className="card space-y-3 p-5">
          <div className="h-3 w-40 animate-pulse rounded bg-canvas" />
          <div className="h-4 w-4/5 animate-pulse rounded bg-canvas" />
          <div className="h-3 w-3/5 animate-pulse rounded bg-canvas" />
        </div>
      ))}
    </div>
  );
}
