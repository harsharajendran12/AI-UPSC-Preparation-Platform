import type { NextRequest } from 'next/server';
import { briefsEnabled, writeBriefs } from '@/lib/current-affairs/brief';
import { getNewsDay, NOTED_STORIES } from '@/lib/current-affairs/news';

/** Collecting and writing study notes can take a few minutes. */
export const maxDuration = 300;

/**
 * Collects the latest news into the archive and writes any missing study notes.
 * For serverless hosts, where no timer runs between requests: call it from a scheduled job every 15 minutes,
 * with the header `Authorization: Bearer <CRON_SECRET>`.
 */
async function collect(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return Response.json({ error: 'Set CRON_SECRET to use this endpoint' }, { status: 503 });
  if (request.headers.get('authorization') !== `Bearer ${secret}`) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const day = await getNewsDay(null, { backgroundNotes: false });
  // Wait for the notes here, so a serverless function is not stopped before they are saved.
  const notes = briefsEnabled() ? await writeBriefs(day.stories.slice(0, NOTED_STORIES).filter(s => !s.brief)) : 0;
  return Response.json({ stories: day.stories.length, sources: `${day.sourcesOk}/${day.sourcesTotal}`, notesWritten: notes });
}

export const GET = collect;
export const POST = collect;
