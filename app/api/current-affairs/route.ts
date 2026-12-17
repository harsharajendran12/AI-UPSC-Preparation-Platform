import type { NextRequest } from 'next/server';
import { EARLIEST_DATE, isValidDate, todayIST } from '@/lib/current-affairs/dates';
import { getNewsDay } from '@/lib/current-affairs/news';

/**
 * GET /api/current-affairs            → the latest examination-relevant news
 * GET /api/current-affairs?date=Y-M-D → the news of one day (IST)
 * Optional: limit=N to return only the top N stories.
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const date = params.get('date');
  if (date !== null && (!isValidDate(date) || date < EARLIEST_DATE || date > todayIST())) {
    return Response.json({ error: `date must be a day between ${EARLIEST_DATE} and today, as YYYY-MM-DD` }, { status: 400 });
  }
  const day = await getNewsDay(date);
  const limit = Number(params.get('limit'));
  if (Number.isInteger(limit) && limit > 0) day.stories = day.stories.slice(0, limit);
  return Response.json(day, { headers: { 'Cache-Control': 'public, max-age=120, stale-while-revalidate=600' } });
}
