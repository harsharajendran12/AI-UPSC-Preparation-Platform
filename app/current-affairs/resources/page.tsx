import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/icons';
import { stagger } from '@/components/ui';
import { reports, resourceGroups } from '@/lib/current-affairs/resources';

export const metadata: Metadata = { title: 'Study resources · Current Affairs · Sutra' };

const CADENCE_STYLE = {
  Daily: 'bg-brand-50 text-brand',
  Weekly: 'bg-sky-50 text-sky-700',
  Monthly: 'bg-saffron-50 text-saffron-600',
  Yearly: 'bg-jade-50 text-jade',
  Reference: 'bg-canvas text-muted',
} as const;

const ROUTINE = [
  { when: 'Every day', what: 'The day’s news here, one newspaper’s editorial page, and the PIB release behind any big announcement.', icon: 'news' },
  { when: 'Every week', what: 'Revise the week by topic, make short notes, and watch one Sansad TV discussion.', icon: 'repeat' },
  { when: 'Every month', what: 'Yojana or Kurukshetra, PRS’s Monthly Policy Review, and the RBI’s policy statement when there is one.', icon: 'calendar' },
  { when: 'Every year', what: 'Economic Survey, Union Budget, India Year Book, and the reports and indices below.', icon: 'book' },
];

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-8 px-4 py-6 md:px-8 md:py-8">
      <Link href="/current-affairs" className="group inline-flex items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-brand">
        <Icon name="back" size={15} className="transition-transform group-hover:-translate-x-1" /> Current Affairs
      </Link>

      <header className="animate-fade-up">
        <div className="eyebrow">Study resources</div>
        <h1 className="mt-2 font-display text-[34px] font-medium leading-[1.05] tracking-[-.025em] text-ink md:text-[46px]">
          Everything beyond <em className="text-brand">the headlines.</em>
        </h1>
        <p className="mt-3 max-w-[700px] text-[14.5px] leading-relaxed text-muted">
          The primary sources, magazines, reports and papers that turn the daily news into marks. Every link goes to the official or publisher’s site.
        </p>
      </header>

      <section aria-labelledby="routine" className="animate-fade-up" style={stagger(0, 0, 100)}>
        <h2 id="routine" className="eyebrow">A routine that covers everything</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {ROUTINE.map(r => (
            <div key={r.when} className="card p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand"><Icon name={r.icon} size={17} /></span>
              <h3 className="mt-3 text-[14px] font-semibold text-ink">{r.when}</h3>
              <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{r.what}</p>
            </div>
          ))}
        </div>
      </section>

      <nav aria-label="Resource sections" className="scrollbar-none -mx-1 flex gap-1.5 overflow-x-auto px-1">
        {resourceGroups.map(g => (
          <a key={g.id} href={`#${g.id}`} className="chip shrink-0 bg-white text-muted ring-1 ring-line transition hover:text-brand">
            <Icon name={g.icon} size={12} /> {g.title}
          </a>
        ))}
        <a href="#reports" className="chip shrink-0 bg-white text-muted ring-1 ring-line transition hover:text-brand">
          <Icon name="list" size={12} /> Reports and indices
        </a>
      </nav>

      <div className="space-y-8">
        {resourceGroups.map(g => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-24">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand ring-1 ring-line"><Icon name={g.icon} size={17} /></span>
              <div>
                <h2 id={`${g.id}-title`} className="text-[18px] font-semibold tracking-[-.01em] text-ink">{g.title}</h2>
                <p className="text-[12.5px] text-muted">{g.note}</p>
              </div>
            </div>
            <ul className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {g.items.map(r => (
                <li key={r.name}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="card card-hover group flex h-full flex-col p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[14px] font-semibold text-ink transition-colors group-hover:text-brand">{r.name}</h3>
                      <span className={`chip shrink-0 px-2 py-0.5 text-[10px] ${CADENCE_STYLE[r.cadence]}`}>{r.cadence}</span>
                    </div>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{r.what}</p>
                    <p className="mt-auto flex items-start gap-1.5 pt-3 text-[12px] font-medium text-ink">
                      <Icon name="target" size={13} className="mt-0.5 shrink-0 text-saffron" /> {r.use}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section id="reports" aria-labelledby="reports-title" className="scroll-mt-24">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand ring-1 ring-line"><Icon name="list" size={17} /></span>
            <div>
              <h2 id="reports-title" className="text-[18px] font-semibold tracking-[-.01em] text-ink">Reports and indices</h2>
              <p className="text-[12.5px] text-muted">Prelims asks who publishes them; Mains asks what they say about India. Note India’s rank each year.</p>
            </div>
          </div>
          <div className="card mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-line text-[11px] uppercase tracking-wider text-subtle">
                  <th scope="col" className="px-4 py-3 font-semibold">Report or index</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Published by</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Paper</th>
                </tr>
              </thead>
              <tbody>
                {reports.map(r => (
                  <tr key={r.name} className="border-b border-line/70 last:border-0">
                    <td className="px-4 py-2.5">
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:text-brand">{r.name}</a>
                    </td>
                    <td className="px-4 py-2.5 text-muted">{r.by}</td>
                    <td className="px-4 py-2.5"><span className="rounded-md border border-line px-1.5 py-0.5 text-[10.5px] font-semibold text-muted">{r.paper}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
