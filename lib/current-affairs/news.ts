import { classify } from './classify';
import { addDays, istDate, todayIST } from './dates';
import { parseFeed, type FeedItem } from './rss';
import { briefsEnabled, writeBriefs } from './brief';
import { activeFeeds, knownSources, searchUrl, sourceMode } from './sources';
import { readBriefs, readStories, saveStories } from './store';
import type { Brief, CategoryId, Coverage, NewsDay, SourceKind, Story } from './types';

/** How long fetched feeds are reused, in seconds. The latest view refreshes often; past days rarely change. */
const REVALIDATE = { latest: 600, recent: 1800, past: 21600 } as const;
const TIMEOUT_MS = 12_000;
const CONCURRENCY = 8;
const MAX_STORIES = 300;
export const NOTED_STORIES = 60;

type Candidate = {
  title: string; summary: string; url: string; source: string; kind: SourceKind;
  publishedAt: Date; categories: CategoryId[]; papers: Story['papers']; tags: Story['tags']; score: number;
};

async function fetchFeed(url: string, revalidate: number): Promise<FeedItem[] | null> {
  const request = fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; SutraNewsReader/1.0)', 'Accept-Language': 'en-IN,en;q=0.9', Accept: 'application/rss+xml, application/xml, text/xml' },
    next: { revalidate },
  }).then(async res => (res.ok ? parseFeed(await res.text()) : null));
  // A timeout without an abort signal, so the response can still be cached when it arrives.
  const timeout = new Promise<null>(resolve => setTimeout(() => resolve(null), TIMEOUT_MS));
  try {
    return await Promise.race([request, timeout]);
  } catch {
    return null;
  }
}

async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  const worker = async () => { while (next < items.length) { const i = next++; out[i] = await fn(items[i]); } };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

/** Indic and Perso-Arabic scripts. The reader is in English, so headlines mostly in other scripts are skipped. */
const NON_LATIN = /[\u0900-\u0DFF\u0600-\u06FF]/g;
function mostlyNonLatin(text: string): boolean {
  const other = text.match(NON_LATIN)?.length ?? 0;
  const latin = text.match(/[a-z]/gi)?.length ?? 0;
  return other > latin;
}

/** Signs that a story concerns India. Topic searches are worldwide, and another country's domestic news is not examinable. */
const INDIA = /\b(india\w*|bharat|centre|union (?:government|cabinet|minister)|modi|lok sabha|rajya sabha|parliament|rbi|sebi|isro|drdo|niti|cji|crore|lakh|rs\.?|delhi|mumbai|kolkata|chennai|bengaluru|hyderabad|andhra|arunachal|assam|bihar|chhattisgarh|goa|gujarat|haryana|himachal|jharkhand|karnataka|kerala|madhya pradesh|maharashtra|manipur|meghalaya|mizoram|nagaland|odisha|punjab|rajasthan|sikkim|tamil nadu|telangana|tripura|uttar pradesh|uttarakhand|bengal|jammu|kashmir|ladakh|puducherry|lakshadweep|andaman|himalaya\w*|ganga|brahmaputra|western ghats)\b|₹/i;

/** Drops the “ - Outlet” and “ | Outlet” that search results add to headlines. */
function cleanTitle(title: string, source?: string): string {
  let t = title;
  if (source && t.endsWith(` - ${source}`)) t = t.slice(0, -(source.length + 3));
  else {
    const i = t.lastIndexOf(' - ');
    if (i > 20) t = t.slice(0, i);
  }
  if (source && t.endsWith(` | ${source}`)) t = t.slice(0, -(source.length + 3));
  return t.trim();
}

const kindOfOutlet = (name: string): SourceKind | undefined => knownSources.find(s => s.match.test(name))?.kind;

const STOP = new Set('the a an and or of to in on for with from by at as is are was were be been has have had its it this that after over amid into about new says said will can india india’s indian govt government centre union minister'.split(' '));

const tokens = (title: string) =>
  new Set(title.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !STOP.has(w)));

function similarity(a: Set<string>, b: Set<string>): number {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared++;
  // Three shared words at least, so short headlines on different subjects stay apart.
  return shared < 3 ? 0 : shared / Math.min(a.size, b.size);
}

function hash(text: string): string {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
}

const KIND_RANK: Record<SourceKind, number> = { official: 0, analysis: 1, newspaper: 2, upsc: 3 };

/** Groups the same story told by several outlets, so each appears once with all its coverage. */
function cluster(candidates: Candidate[]): Story[] {
  type Group = { members: Candidate[]; words: Set<string> };
  const groups: Group[] = [];
  const index = new Map<string, number[]>();

  for (const c of [...candidates].sort((a, b) => b.score - a.score)) {
    const words = tokens(c.title);
    const seen = new Set<number>();
    let match = -1;
    for (const w of words) {
      for (const g of index.get(w) ?? []) {
        if (seen.has(g)) continue;
        seen.add(g);
        if (words.size >= 3 && similarity(words, groups[g].words) >= 0.6) { match = g; break; }
      }
      if (match >= 0) break;
    }
    if (match >= 0) { groups[match].members.push(c); continue; }
    groups.push({ members: [c], words });
    for (const w of words) index.set(w, [...(index.get(w) ?? []), groups.length - 1]);
  }

  return groups.map(({ members }) => {
    // Lead with the most authoritative outlet, then the best-scored telling of the story.
    const lead = [...members].sort((a, b) => KIND_RANK[a.kind] - KIND_RANK[b.kind] || b.score - a.score)[0];
    const coverage: Coverage[] = [];
    for (const m of [lead, ...members]) if (!coverage.some(c => c.source === m.source)) coverage.push({ source: m.source, url: m.url, kind: m.kind });
    const merge = <T,>(pick: (m: Candidate) => T[]) => [...new Set(members.flatMap(pick))];
    const best = Math.max(...members.map(m => m.score));
    return {
      id: hash(lead.url),
      title: lead.title,
      summary: lead.summary || members.find(m => m.summary)?.summary || '',
      url: lead.url,
      source: lead.source,
      kind: lead.kind,
      publishedAt: new Date(Math.min(...members.map(m => m.publishedAt.getTime()))).toISOString(),
      categories: merge(m => m.categories).slice(0, 3),
      papers: (['Prelims', 'GS I', 'GS II', 'GS III', 'GS IV'] as const).filter(p => members.some(m => m.papers.includes(p))),
      tags: merge(m => m.tags).slice(0, 3),
      coverage,
      score: Math.round((best + Math.min(coverage.length - 1, 5) * 1.5) * 10) / 10,
    } satisfies Story;
  });
}

const PAPER_ORDER = ['Prelims', 'GS I', 'GS II', 'GS III', 'GS IV'] as const;

/**
 * Joins two lists of stories. A story in both (the same id, or a headline close enough) appears once,
 * keeping the first list's id so saved study notes stay attached, and gaining the other's coverage.
 */
export function mergeStories(a: Story[], b: Story[]): Story[] {
  const out = a.map(s => ({ ...s, coverage: [...s.coverage] }));
  const words = out.map(s => tokens(s.title));
  const byId = new Map(out.map((s, i) => [s.id, i]));
  for (const s of b) {
    const w = tokens(s.title);
    let i = byId.get(s.id) ?? -1;
    if (i < 0 && w.size >= 3) i = words.findIndex(x => similarity(w, x) >= 0.6);
    if (i < 0) {
      out.push({ ...s, coverage: [...s.coverage] });
      words.push(w);
      byId.set(s.id, out.length - 1);
      continue;
    }
    const t = out[i];
    for (const c of s.coverage) if (!t.coverage.some(x => x.source === c.source)) t.coverage.push(c);
    t.summary ||= s.summary;
    t.categories = [...new Set([...t.categories, ...s.categories])].slice(0, 3);
    t.tags = [...new Set([...t.tags, ...s.tags])].slice(0, 3);
    t.papers = PAPER_ORDER.filter(p => t.papers.includes(p) || s.papers.includes(p));
    t.score = Math.max(t.score, s.score);
    if (s.publishedAt < t.publishedAt) t.publishedAt = s.publishedAt;
  }
  return out;
}

/** Saves stories into the archive of the day each was published (IST). */
function archive(stories: Story[]) {
  const byDay = new Map<string, Story[]>();
  for (const s of stories) {
    const d = istDate(new Date(s.publishedAt));
    byDay.set(d, [...(byDay.get(d) ?? []), s]);
  }
  return Promise.all([...byDay].map(([d, list]) => saveStories(d, list, mergeStories)));
}

/**
 * Gathers the examination-relevant news for one day (in IST), or for the last 30 hours when date is null.
 * Every source is fetched in parallel and cached; a source that fails is skipped, not fatal. What is found
 * is saved to the archive, and the archive fills in stories that have since dropped off the feeds.
 * Missing study notes are written in the background unless backgroundNotes is false.
 */
export async function getNewsDay(date: string | null, { backgroundNotes = true }: { backgroundNotes?: boolean } = {}): Promise<NewsDay> {
  const today = todayIST();
  const latest = date === null;
  const day = date ?? today;
  const daysAgo = Math.round((Date.parse(today) - Date.parse(day)) / 86_400_000);
  const revalidate = latest ? REVALIDATE.latest : daysAgo <= 1 ? REVALIDATE.recent : REVALIDATE.past;
  const feeds = activeFeeds();
  // Direct feeds only hold their newest items, so they help with recent days alone.
  const direct = daysAgo <= 3 ? feeds.direct : [];
  const window = latest ? 'latest' as const : { after: addDays(day, -1), before: addDays(day, 1) };

  type Job = { url: string; name: string; kind: SourceKind; hint?: CategoryId; search: boolean; site: boolean };
  const jobs: Job[] = [
    ...direct.map(f => ({ url: f.url, name: f.name, kind: f.kind, hint: f.hint, search: false, site: false })),
    ...feeds.search.map(f => ({ url: searchUrl(f.query, window), name: f.name, kind: f.kind, hint: f.hint, search: true, site: f.query.startsWith('site:') })),
  ];

  const results = await mapLimit(jobs, CONCURRENCY, job => fetchFeed(job.url, revalidate));
  const now = Date.now();
  const since = now - 30 * 3_600_000;
  const inWindow = (t: number, d: string) => (latest ? t >= since && t <= now + 3_600_000 : d === day);
  const candidates: Candidate[] = [];
  const seenUrls = new Set<string>();

  results.forEach((items, i) => {
    const job = jobs[i];
    for (const item of items ?? []) {
      if (!item.pubDate || seenUrls.has(item.link)) continue;
      if (!inWindow(item.pubDate.getTime(), istDate(item.pubDate))) continue;

      const title = job.search ? cleanTitle(item.title, item.source) : item.title;
      if (mostlyNonLatin(title)) continue;
      const outlet = job.search ? item.source || job.name : job.name;
      const kind = job.site ? job.kind : kindOfOutlet(outlet) ?? (job.search ? 'newspaper' : job.kind);
      // Search results describe themselves with a list of links, which adds nothing.
      const summary = job.search ? '' : item.description.slice(0, 420);

      const c = classify(title, summary, kind, job.hint);
      if (!c) continue;
      // Worldwide topic searches: keep world affairs, but not another country's domestic news.
      if (job.search && !job.site && kind === 'newspaper' && c.categories[0] !== 'ir' && !INDIA.test(`${title} ${outlet}`)) continue;
      seenUrls.add(item.link);
      candidates.push({ title, summary, url: item.link, source: outlet, kind, publishedAt: item.pubDate, ...c });
    }
  });

  const live = cluster(candidates);
  await archive(live);

  // The archive is read first so that stories keep the ids their study notes are saved under.
  const days = latest ? [today, addDays(today, -1)] : [day];
  // A story can be saved under two days when an outlet re-dates it, so the days are merged, not just joined.
  const saved = mergeStories([], (await Promise.all(days.map(readStories))).flat()
    .filter(s => inWindow(Date.parse(s.publishedAt), istDate(new Date(s.publishedAt)))));
  const merged = mergeStories(saved, live);
  const archived = merged.length - live.length;

  const notes = Object.assign({}, ...(await Promise.all(days.map(readBriefs)))) as Record<string, Brief>;
  const stories = merged
    .map(s => (notes[s.id] ? { ...s, brief: notes[s.id] } : s))
    // A study note can overrule the keyword rules and set aside a story that is not examinable.
    .filter(s => s.brief?.relevant !== false)
    // Ids must be unique: the page uses them as React keys.
    .filter((s, i, all) => all.findIndex(o => o.id === s.id) === i)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_STORIES);

  // Notes go to the day's most relevant stories only, which keeps the cost of the AI predictable.
  if (backgroundNotes && briefsEnabled()) void writeBriefs(stories.slice(0, NOTED_STORIES).filter(s => !s.brief));

  return {
    date,
    generatedAt: new Date().toISOString(),
    stories,
    sourcesOk: results.filter(r => r !== null).length,
    sourcesTotal: jobs.length,
    archived: Math.max(archived, 0),
    briefs: briefsEnabled(),
    mode: sourceMode(),
  };
}
