import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { Brief, Story } from './types';

/**
 * A small archive on disk: one JSON file of stories per day (IST), plus one of AI study notes.
 * Feeds hold only their newest items, so saving what each collection finds keeps every story of a day,
 * even after it has dropped off the feeds. Set CURRENT_AFFAIRS_DATA_DIR to keep it elsewhere, such as
 * on a mounted volume. On hosts without a lasting disk the archive lives only as long as the server.
 */
const dir = () => process.env.CURRENT_AFFAIRS_DATA_DIR || path.join(process.cwd(), '.data', 'current-affairs');

const file = (date: string, kind: 'stories' | 'briefs') => path.join(dir(), date.slice(0, 7), `${date}.${kind}.json`);

async function readJson<T>(p: string): Promise<T | null> {
  try {
    return JSON.parse(await fs.readFile(p, 'utf8')) as T;
  } catch {
    return null;
  }
}

/** Writes through a temporary file so a reader never sees half a file. */
async function writeJson(p: string, value: unknown) {
  await fs.mkdir(path.dirname(p), { recursive: true });
  const tmp = `${p}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(value));
  await fs.rename(tmp, p);
}

/** One write at a time per file, so concurrent collections do not lose each other's stories. */
const locks = new Map<string, Promise<unknown>>();
function serial<T>(key: string, task: () => Promise<T>): Promise<T> {
  const run = (locks.get(key) ?? Promise.resolve()).then(task, task);
  locks.set(key, run.catch(() => undefined));
  return run;
}

export async function readStories(date: string): Promise<Story[]> {
  return (await readJson<Story[]>(file(date, 'stories'))) ?? [];
}

/** Adds stories to a day's archive; a story already there keeps its place and gains any new coverage. */
export function saveStories(date: string, stories: Story[], merge: (a: Story[], b: Story[]) => Story[]) {
  const p = file(date, 'stories');
  return serial(p, async () => {
    const existing = (await readJson<Story[]>(p)) ?? [];
    await writeJson(p, merge(existing, stories));
  }).catch(err => console.error(`[current-affairs] could not save ${date}:`, err));
}

export async function readBriefs(date: string): Promise<Record<string, Brief>> {
  return (await readJson<Record<string, Brief>>(file(date, 'briefs'))) ?? {};
}

export function saveBriefs(date: string, briefs: Record<string, Brief>) {
  const p = file(date, 'briefs');
  return serial(p, async () => {
    const existing = (await readJson<Record<string, Brief>>(p)) ?? {};
    await writeJson(p, { ...existing, ...briefs });
  }).catch(err => console.error(`[current-affairs] could not save notes for ${date}:`, err));
}
