/** Date helpers in India Standard Time. News days follow the Indian calendar, wherever the server runs. */

const IST_OFFSET_MS = 330 * 60 * 1000;

/** The earliest date the calendar offers. Search archives hold older news, but coverage thins out. */
export const EARLIEST_DATE = '2020-01-01';

const pad = (n: number) => String(n).padStart(2, '0');

/** YYYY-MM-DD of an instant, in IST. */
export function istDate(instant: Date | number = Date.now()): string {
  const d = new Date((typeof instant === 'number' ? instant : instant.getTime()) + IST_OFFSET_MS);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

export const todayIST = () => istDate();

export function isValidDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
}

/** Adds whole days to a YYYY-MM-DD date. */
export function addDays(date: string, days: number): string {
  const [y, m, d] = date.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + days));
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
}

// Dates are formatted by hand, not with toLocaleString: the server's and the browser's locale data can
// differ in small ways (“am” or “AM”, a comma or none), which breaks hydration of server-rendered pages.
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** The parts of an instant as a clock in India shows them. */
function istParts(iso: string) {
  const d = new Date(Date.parse(iso) + IST_OFFSET_MS);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate(), h: d.getUTCHours(), min: d.getUTCMinutes() };
}

/** “Thursday, 17 December 2026”. */
export function formatLong(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return `${WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}, ${d} ${MONTHS[m - 1]} ${y}`;
}

/** “17 December 2026”. */
export function formatDay(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** “14:05” in IST. */
export function formatTime(iso: string): string {
  const p = istParts(iso);
  return `${pad(p.h)}:${pad(p.min)}`;
}

/** “17 December 2026, 14:05 IST”. */
export function formatDateTime(iso: string): string {
  const p = istParts(iso);
  return `${p.d} ${MONTHS[p.m]} ${p.y}, ${pad(p.h)}:${pad(p.min)} IST`;
}

/** “3 h ago”, “Yesterday”, or a date. */
export function formatRelative(iso: string, now = Date.now()): string {
  const mins = Math.round((now - new Date(iso).getTime()) / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} h ago`;
  if (istDate(new Date(iso)) === addDays(istDate(now), -1)) return 'Yesterday';
  const p = istParts(iso);
  return `${p.d} ${MONTHS[p.m].slice(0, 3)}`;
}
