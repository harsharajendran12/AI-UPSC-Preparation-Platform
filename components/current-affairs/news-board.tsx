'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState, useTransition } from 'react';
import { Icon } from '@/components/icons';
import { stagger } from '@/components/ui';
import { categories, categoryById, papers, sourceKinds } from '@/lib/current-affairs/categories';
import { formatRelative, formatTime } from '@/lib/current-affairs/dates';
import type { CategoryId, NewsDay, Paper, SourceKind, Story } from '@/lib/current-affairs/types';

const REFRESH_MS = 10 * 60 * 1000;
const PAGE = 30;

const KIND_STYLE: Record<SourceKind, string> = {
  official: 'bg-jade-50 text-jade',
  newspaper: 'bg-canvas text-muted',
  analysis: 'bg-saffron-50 text-saffron-600',
  upsc: 'bg-brand-50 text-brand',
};
const kindLabel = Object.fromEntries(sourceKinds.map(k => [k.id, k.label])) as Record<SourceKind, string>;

type Sort = 'relevance' | 'newest';

export function NewsBoard({ day }: { day: NewsDay }) {
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryId | 'all'>('all');
  const [paper, setPaper] = useState<Paper | 'all'>('all');
  const [kind, setKind] = useState<SourceKind | 'all'>('all');
  const [factsOnly, setFactsOnly] = useState(false);
  const [sort, setSort] = useState<Sort>('relevance');
  const [shown, setShown] = useState(PAGE);
  const [now, setNow] = useState(() => Date.parse(day.generatedAt));

  // The latest view keeps itself current: it asks the server for fresh news every few minutes.
  useEffect(() => {
    setNow(Date.now());
    const tick = setInterval(() => setNow(Date.now()), 60_000);
    if (day.date !== null) return () => clearInterval(tick);
    const refresh = setInterval(() => startRefresh(() => router.refresh()), REFRESH_MS);
    return () => { clearInterval(tick); clearInterval(refresh); };
  }, [day.date, router]);

  useEffect(() => setShown(PAGE), [query, category, paper, kind, factsOnly, sort, day]);

  const counts = useMemo(() => {
    const c: Partial<Record<CategoryId, number>> = {};
    for (const s of day.stories) for (const id of s.categories) c[id] = (c[id] ?? 0) + 1;
    return c;
  }, [day.stories]);

  const filtered = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const list = day.stories.filter(s =>
      (category === 'all' || s.categories.includes(category)) &&
      (paper === 'all' || s.papers.includes(paper)) &&
      (kind === 'all' || s.coverage.some(c => c.kind === kind)) &&
      (!factsOnly || s.tags.length > 0) &&
      words.every(w => `${s.title} ${s.summary} ${s.source} ${s.tags.join(' ')} ${s.brief ? `${s.brief.why} ${s.brief.prelims.join(' ')}` : ''}`.toLowerCase().includes(w)),
    );
    return sort === 'newest' ? [...list].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)) : list;
  }, [day.stories, query, category, paper, kind, factsOnly, sort]);

  const filtersOn = category !== 'all' || paper !== 'all' || kind !== 'all' || factsOnly || query !== '';
  const reset = () => { setCategory('all'); setPaper('all'); setKind('all'); setFactsOnly(false); setQuery(''); };

  return (
    <div className="space-y-4">
      {/* Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-[12px] text-muted">
        <span>
          <strong className="font-semibold text-ink">{day.stories.length}</strong> examination-relevant stories from{' '}
          <strong className="font-semibold text-ink">{day.sourcesOk}</strong> of {day.sourcesTotal} sources
          {day.archived > 0 && <> ({day.archived} kept from the archive)</>}
          {day.date === null && <> · updated {formatRelative(day.generatedAt, now).toLowerCase()}</>}
        </span>
        {day.date === null && (
          <button onClick={() => startRefresh(() => router.refresh())} disabled={refreshing} className="inline-flex items-center gap-1.5 font-semibold text-brand disabled:opacity-60">
            <Icon name="refresh" size={14} className={refreshing ? 'animate-spin' : ''} /> {refreshing ? 'Refreshing…' : 'Refresh'}
          </button>
        )}
      </div>

      {(day.mode === 'public' || !day.briefs) && (
        <div className="flex flex-col gap-1.5 rounded-xl border border-line bg-white/70 px-4 py-3 text-[12px] leading-relaxed text-muted">
          {day.mode === 'public' && <p><strong className="font-semibold text-ink">Public sources only.</strong> Newspapers and news search are switched off on this deployment, so coverage is limited to government, Parliament, regulator and UN feeds.</p>}
          {!day.briefs && <p><strong className="font-semibold text-ink">AI study notes are off.</strong> With an Anthropic API key on the server, each of the day’s top stories gets a summary, why it matters, Prelims facts and a Mains question.</p>}
        </div>
      )}

      {/* Filters */}
      <section className="card space-y-3 p-3 md:p-4" aria-label="Filter stories">
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="flex h-10 flex-1 items-center gap-2 rounded-xl border border-line bg-canvas/60 px-3 focus-within:border-brand-200">
            <Icon name="search" size={16} className="text-subtle" />
            <input
              value={query} onChange={e => setQuery(e.target.value)} placeholder="Search headlines, e.g. RBI, Ramsar, Article 356"
              className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-subtle" aria-label="Search stories"
            />
            {query && <button onClick={() => setQuery('')} aria-label="Clear search" className="text-subtle hover:text-ink"><Icon name="close" size={14} /></button>}
          </label>
          <div className="flex gap-2">
            <select value={kind} onChange={e => setKind(e.target.value as SourceKind | 'all')} aria-label="Source type" className="h-10 rounded-xl border border-line bg-white px-3 text-[12.5px] font-medium text-ink">
              <option value="all">All sources</option>
              {sourceKinds.map(k => <option key={k.id} value={k.id}>{k.label}</option>)}
            </select>
            <select value={sort} onChange={e => setSort(e.target.value as Sort)} aria-label="Sort stories" className="h-10 rounded-xl border border-line bg-white px-3 text-[12.5px] font-medium text-ink">
              <option value="relevance">Most relevant</option>
              <option value="newest">Newest first</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Paper">
          {(['all', ...papers] as const).map(p => (
            <button key={p} onClick={() => setPaper(p)} aria-pressed={paper === p}
              className={`chip transition ${paper === p ? 'bg-ink text-white' : 'bg-canvas text-muted hover:text-ink'}`}>
              {p === 'all' ? 'All papers' : p}
            </button>
          ))}
          <span className="mx-1 hidden h-4 w-px bg-line sm:inline-block" />
          <button onClick={() => setFactsOnly(f => !f)} aria-pressed={factsOnly}
            className={`chip transition ${factsOnly ? 'bg-saffron text-white' : 'bg-saffron-50 text-saffron-600 hover:bg-saffron-100'}`}>
            <Icon name="target" size={12} /> Prelims facts
          </button>
        </div>

        <div className="scrollbar-none -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5" role="group" aria-label="Syllabus area">
          <button onClick={() => setCategory('all')} aria-pressed={category === 'all'}
            className={`chip shrink-0 transition ${category === 'all' ? 'bg-brand text-white' : 'bg-white text-muted ring-1 ring-line hover:text-ink'}`}>
            All topics
          </button>
          {categories.filter(c => counts[c.id]).map(c => (
            <button key={c.id} onClick={() => setCategory(c.id)} aria-pressed={category === c.id}
              className={`chip shrink-0 transition ${category === c.id ? 'bg-brand text-white' : 'bg-white text-muted ring-1 ring-line hover:text-ink'}`}>
              {c.label} <span className="opacity-60">{counts[c.id]}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Stories */}
      {filtered.length === 0 ? (
        <div className="card flex flex-col items-center px-6 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-canvas text-subtle"><Icon name="news" size={22} /></span>
          <h3 className="mt-4 text-[15px] font-semibold text-ink">{day.stories.length === 0 ? 'No stories found for this day' : 'No stories match these filters'}</h3>
          <p className="mt-1 max-w-[380px] text-[13px] text-muted">
            {day.stories.length === 0
              ? day.sourcesOk === 0 ? 'The news sources could not be reached. Check your connection and try again.' : 'Sources had little examination-relevant news for this date. Try a nearby day.'
              : 'Try another topic or paper, or clear the search.'}
          </p>
          {filtersOn && <button onClick={reset} className="btn-ghost mt-5">Clear filters</button>}
        </div>
      ) : (
        <>
          <ul className="space-y-3">
            {filtered.slice(0, shown).map((s, i) => <StoryCard key={s.id} story={s} index={i} now={now} latest={day.date === null} />)}
          </ul>
          {shown < filtered.length && (
            <div className="flex justify-center pt-2">
              <button onClick={() => setShown(n => n + PAGE)} className="btn-ghost">
                Show more <span className="text-subtle">({filtered.length - shown} left)</span>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function StoryCard({ story: s, index, now, latest }: { story: Story; index: number; now: number; latest: boolean }) {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState(false);
  const more = s.coverage.length - 1;
  return (
    <li className="card card-hover animate-fade-up p-4 md:p-5" style={stagger(Math.min(index, 8), 40)}>
      <div className="flex flex-wrap items-center gap-1.5">
        {s.categories.map(id => (
          <span key={id} className={`chip py-0.5 ${categoryById[id].chip}`}>
            <Icon name={categoryById[id].icon} size={11} /> {categoryById[id].label}
          </span>
        ))}
        {s.tags.map(t => <span key={t} className="chip bg-saffron-50 py-0.5 text-saffron-600">{t}</span>)}
      </div>

      <h3 className="mt-2.5 text-[15.5px] font-semibold leading-snug text-ink">
        <a href={s.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand">
          {s.title}
        </a>
      </h3>
      {(s.brief?.summary || s.summary) && <p className="mt-1.5 line-clamp-3 text-[13px] leading-relaxed text-muted">{s.brief?.summary || s.summary}</p>}

      {s.brief && (
        <div className="mt-3 rounded-xl bg-brand-50/60 px-3.5 py-3">
          <p className="text-[12.5px] leading-relaxed text-ink">
            <span className="font-semibold text-brand">Why it matters · </span>{s.brief.why}
          </p>
          {(s.brief.prelims.length > 0 || s.brief.mains) && (
            <button onClick={() => setNotes(n => !n)} aria-expanded={notes} className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-semibold text-brand">
              {notes ? 'Hide' : 'Show'} Prelims facts and Mains question
              <Icon name="down" size={12} className={`transition-transform ${notes ? 'rotate-180' : ''}`} />
            </button>
          )}
          {notes && (
            <div className="mt-2 animate-fade-in space-y-2.5 border-t border-brand-100 pt-2.5">
              {s.brief.prelims.length > 0 && (
                <div>
                  <div className="text-[10.5px] font-semibold uppercase tracking-wider text-saffron-600">For Prelims</div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12.5px] text-ink">
                    {s.brief.prelims.map(f => <li key={f}>{f}</li>)}
                  </ul>
                </div>
              )}
              {s.brief.mains && (
                <div>
                  <div className="text-[10.5px] font-semibold uppercase tracking-wider text-saffron-600">Practise for Mains</div>
                  <p className="mt-1 text-[12.5px] italic text-ink">{s.brief.mains}</p>
                </div>
              )}
              <p className="text-[10.5px] text-subtle">AI-written study note. Check facts against the source before relying on them.</p>
            </div>
          )}
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11.5px]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
          {s.source}
          <span className={`chip px-2 py-0.5 text-[10px] ${KIND_STYLE[s.kind]}`}>{kindLabel[s.kind]}</span>
        </span>
        <span className="text-subtle" title={new Date(s.publishedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}>
          {latest ? formatRelative(s.publishedAt, now) : formatTime(s.publishedAt)}
        </span>
        {more > 0 && (
          <button onClick={() => setOpen(o => !o)} aria-expanded={open} className="inline-flex items-center gap-1 font-semibold text-brand">
            +{more} more {more === 1 ? 'outlet' : 'outlets'}
            <Icon name="down" size={12} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        )}
        <span className="ml-auto flex gap-1">
          {s.papers.map(p => <span key={p} className="rounded-md border border-line px-1.5 py-0.5 text-[10.5px] font-semibold text-muted">{p}</span>)}
        </span>
      </div>

      {open && (
        <ul className="mt-3 grid animate-fade-in gap-1 border-t border-line pt-3 sm:grid-cols-2">
          {s.coverage.slice(1).map(c => (
            <li key={c.url}>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-ink transition hover:bg-canvas">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${c.kind === 'official' ? 'bg-jade' : c.kind === 'analysis' ? 'bg-saffron' : c.kind === 'upsc' ? 'bg-brand' : 'bg-subtle'}`} />
                <span className="truncate">{c.source}</span>
                <Icon name="arrow" size={12} className="ml-auto shrink-0 text-subtle transition group-hover:translate-x-0.5 group-hover:text-brand" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
