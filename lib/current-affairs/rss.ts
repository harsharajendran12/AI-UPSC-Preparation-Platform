/** A small, dependency-free reader for RSS 2.0 and Atom feeds. */

export type FeedItem = {
  title: string;
  link: string;
  description: string;
  pubDate: Date | null;
  /** The outlet a search result came from (Google News sets this). */
  source?: string;
};

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—', hellip: '…' };

export function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code: string) => {
    if (code[0] === '#') {
      const n = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : whole;
    }
    return ENTITIES[code.toLowerCase()] ?? whole;
  });
}

const unwrapCdata = (text: string) => text.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');

/** Turns a fragment of feed HTML into plain text. */
export function toPlainText(html: string): string {
  // Entities are decoded twice because many feeds escape their HTML and then escape it again.
  const once = decodeEntities(unwrapCdata(html));
  return decodeEntities(once.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function tag(block: string, name: string): string {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'));
  return m ? m[1] : '';
}

function parseDate(raw: string): Date | null {
  const text = toPlainText(raw).replace(/\s+IST$/i, ' +0530');
  if (!text) return null;
  let d = new Date(text);
  // Some Indian government feeds omit the zone; they mean IST.
  if (!/(?:[+-]\d{2}:?\d{2}|gmt|utc|z|[a-z]{3})\s*$/i.test(text)) d = new Date(`${text} +0530`);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function parseFeed(xml: string): FeedItem[] {
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) ?? [];
  const items: FeedItem[] = [];
  for (const block of blocks) {
    const title = toPlainText(tag(block, 'title'));
    let link = toPlainText(tag(block, 'link'));
    if (!link) link = block.match(/<link[^>]*href="([^"]+)"/i)?.[1] ?? '';
    if (!title || !link) continue;
    items.push({
      title,
      link: decodeEntities(link),
      description: toPlainText(tag(block, 'description') || tag(block, 'summary') || tag(block, 'content')),
      pubDate: parseDate(tag(block, 'pubDate') || tag(block, 'published') || tag(block, 'updated') || tag(block, 'dc:date')),
      source: toPlainText(tag(block, 'source')) || undefined,
    });
  }
  return items;
}
