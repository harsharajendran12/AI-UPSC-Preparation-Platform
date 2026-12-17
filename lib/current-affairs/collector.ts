import { getNewsDay } from './news';

let started = false;

/**
 * Collects the latest news on a timer, so the archive and study notes stay current even when nobody
 * has the page open. Runs on servers that stay up (`next start`, a container or a VM). On serverless
 * hosts, call /api/current-affairs/collect from a scheduled job instead.
 *
 * CURRENT_AFFAIRS_COLLECT_MINUTES sets the interval (default 15; 0 turns it off).
 */
export function startCollector() {
  if (started) return;
  started = true;
  const minutes = Number(process.env.CURRENT_AFFAIRS_COLLECT_MINUTES ?? 15);
  if (!Number.isFinite(minutes) || minutes <= 0) return;

  let running = false;
  const collect = async () => {
    if (running) return;
    running = true;
    try {
      const day = await getNewsDay(null);
      console.log(`[current-affairs] collected ${day.stories.length} stories from ${day.sourcesOk}/${day.sourcesTotal} sources`);
    } catch (err) {
      console.error('[current-affairs] collection failed:', err);
    } finally {
      running = false;
    }
  };
  setTimeout(collect, 15_000).unref();
  setInterval(collect, minutes * 60_000).unref();
}
