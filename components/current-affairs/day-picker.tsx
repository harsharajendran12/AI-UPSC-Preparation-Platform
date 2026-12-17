'use client';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { Icon } from '@/components/icons';
import { addDays, EARLIEST_DATE, formatLong } from '@/lib/current-affairs/dates';
import { NewsCalendar } from './calendar';

const hrefFor = (date: string | null) => (date ? `/current-affairs?date=${date}` : '/current-affairs');

/** Chooses the news day: the latest news, a day from the calendar, or the day before or after. */
export function DayPicker({ date, today }: { date: string | null; today: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  // On small screens the calendar folds away, so the news stays near the top of the page.
  const [open, setOpen] = useState(false);
  const go = (next: string | null) => { setOpen(false); start(() => router.push(hrefFor(next), { scroll: false })); };
  const current = date ?? today;
  const prev = addDays(current, -1);
  const next = addDays(current, 1);

  return (
    <section className="card p-4 md:p-5" aria-busy={pending}>
      <div className="flex items-center justify-between">
        <div className="eyebrow">News by date</div>
        {pending && <span className="text-[11px] font-medium text-brand">Loading…</span>}
      </div>

      <button
        onClick={() => go(null)}
        className={`mt-3 flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition
          ${date === null ? 'border-brand-200 bg-brand-50 text-brand' : 'border-line bg-white text-ink hover:border-brand-200'}`}
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className={`absolute inline-flex h-full w-full rounded-full ${date === null ? 'animate-ping bg-brand/60' : ''}`} />
          <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${date === null ? 'bg-brand' : 'bg-subtle'}`} />
        </span>
        <span className="flex-1">
          <span className="block text-[13.5px] font-semibold">Latest news</span>
          <span className="block text-[11.5px] text-muted">The last 30 hours, refreshed through the day</span>
        </span>
      </button>

      <button
        onClick={() => setOpen(o => !o)} aria-expanded={open}
        className="mt-2 flex w-full items-center gap-3 rounded-xl border border-line px-3 py-2.5 text-left transition hover:border-brand-200 lg:hidden"
      >
        <Icon name="calendar" size={17} className="text-brand" />
        <span className="flex-1 text-[13px] font-semibold text-ink">{date ? formatLong(date) : 'Choose a date'}</span>
        <Icon name="down" size={15} className={`text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <div className={`mt-4 border-t border-line pt-4 ${open ? 'block' : 'hidden'} lg:block`}>
        <NewsCalendar key={current.slice(0, 7)} selected={date} today={today} onSelect={d => go(d)} />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button onClick={() => go(prev)} disabled={prev < EARLIEST_DATE} className="btn-ghost h-9 justify-center px-2 text-[12px] disabled:opacity-40">
          <Icon name="prev" size={14} /> Previous day
        </button>
        <button onClick={() => go(next)} disabled={date === null || next > today} className="btn-ghost h-9 justify-center px-2 text-[12px] disabled:opacity-40">
          Next day <Icon name="next" size={14} />
        </button>
      </div>
    </section>
  );
}
