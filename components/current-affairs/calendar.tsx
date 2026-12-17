'use client';
import { useState } from 'react';
import { Icon } from '@/components/icons';
import { EARLIEST_DATE } from '@/lib/current-affairs/dates';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const pad = (n: number) => String(n).padStart(2, '0');

/** A month grid for choosing a news day. Days after today and before the archive starts are disabled. */
export function NewsCalendar({ selected, today, onSelect }: { selected: string | null; today: string; onSelect: (date: string) => void }) {
  const anchor = selected ?? today;
  const [view, setView] = useState({ year: Number(anchor.slice(0, 4)), month: Number(anchor.slice(5, 7)) - 1 });

  const first = new Date(Date.UTC(view.year, view.month, 1));
  const daysInMonth = new Date(Date.UTC(view.year, view.month + 1, 0)).getUTCDate();
  const lead = (first.getUTCDay() + 6) % 7; // Monday first
  const cells: (string | null)[] = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => `${view.year}-${pad(view.month + 1)}-${pad(i + 1)}`),
  ];

  const monthKey = `${view.year}-${pad(view.month + 1)}`;
  const canPrev = monthKey > EARLIEST_DATE.slice(0, 7);
  const canNext = monthKey < today.slice(0, 7);
  const shift = (by: number) => setView(v => {
    const d = new Date(Date.UTC(v.year, v.month + by, 1));
    return { year: d.getUTCFullYear(), month: d.getUTCMonth() };
  });

  const label = first.toLocaleDateString('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const years: number[] = [];
  for (let y = Number(today.slice(0, 4)); y >= Number(EARLIEST_DATE.slice(0, 4)); y--) years.push(y);

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <button onClick={() => shift(-1)} disabled={!canPrev} aria-label="Previous month" className="rounded-lg p-1.5 text-muted transition hover:bg-canvas hover:text-ink disabled:opacity-30">
          <Icon name="prev" size={16} />
        </button>
        <div className="flex items-center gap-1">
          <span className="text-[14px] font-semibold text-ink" aria-live="polite">{label.split(' ')[0]}</span>
          <select
            aria-label="Year" value={view.year}
            onChange={e => {
              const year = Number(e.target.value);
              const month = `${year}-${pad(view.month + 1)}` > today.slice(0, 7) ? Number(today.slice(5, 7)) - 1 : view.month;
              setView({ year, month });
            }}
            className="cursor-pointer rounded-md bg-transparent py-0.5 text-[14px] font-semibold text-ink hover:bg-canvas"
          >
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <button onClick={() => shift(1)} disabled={!canNext} aria-label="Next month" className="rounded-lg p-1.5 text-muted transition hover:bg-canvas hover:text-ink disabled:opacity-30">
          <Icon name="next" size={16} />
        </button>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1 text-center" role="grid" aria-label={`News days in ${label}`}>
        {WEEKDAYS.map(d => <div key={d} className="pb-1 text-[10.5px] font-semibold uppercase tracking-wider text-subtle">{d}</div>)}
        {cells.map((date, i) => {
          if (!date) return <div key={`blank-${i}`} />;
          const disabled = date > today || date < EARLIEST_DATE;
          const isSelected = date === selected;
          const isToday = date === today;
          return (
            <button
              key={date} disabled={disabled} onClick={() => onSelect(date)}
              aria-pressed={isSelected} aria-label={new Date(`${date}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}
              className={`relative flex aspect-square items-center justify-center rounded-lg text-[12.5px] font-medium transition
                ${isSelected ? 'bg-brand text-white shadow-glow' : disabled ? 'cursor-default text-subtle/50' : 'text-ink hover:bg-brand-50 hover:text-brand'}
                ${isToday && !isSelected ? 'ring-1 ring-inset ring-brand-200 font-semibold text-brand' : ''}`}
            >
              {Number(date.slice(8))}
              {isToday && <span className={`absolute bottom-1 h-1 w-1 rounded-full ${isSelected ? 'bg-white' : 'bg-brand'}`} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
