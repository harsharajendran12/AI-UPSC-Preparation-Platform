import Anthropic from '@anthropic-ai/sdk';
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod';
import { z } from 'zod';
import { categoryById } from './categories';
import { istDate } from './dates';
import { saveBriefs } from './store';
import type { Brief, Story } from './types';

/**
 * AI study notes: for each story, what happened, why it matters for the examination, facts for Prelims
 * and a Mains-style question. They are written once per story and saved with the archive.
 *
 * Switched on when ANTHROPIC_API_KEY (or ANTHROPIC_AUTH_TOKEN) is set; CURRENT_AFFAIRS_BRIEFS=off turns them off.
 */
export const briefsEnabled = () =>
  process.env.CURRENT_AFFAIRS_BRIEFS !== 'off' && Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);

const MODEL = 'claude-opus-5-5';
/** Stories per request, and the most notes written per collection, to keep cost predictable. */
const BATCH = 20;
const PER_RUN = 40;

const NotesSchema = z.object({
  notes: z.array(z.object({
    id: z.string(),
    relevant: z.boolean(),
    summary: z.string(),
    why: z.string(),
    prelims: z.array(z.string()),
    mains: z.string(),
  })),
});

const SYSTEM = `You write current affairs study notes for candidates preparing for India's UPSC Civil Services Examination.

You receive news stories as JSON, each with an id, headline, outlet, any excerpt the outlet published, and the syllabus areas it was filed under. Return one note per story, with the same id.

For each story:
- relevant: true if a UPSC candidate should know it (constitution, governance, schemes, economy, international relations, environment, science and technology, security, society, history and culture, geography, disasters, reports and indices, notable appointments and awards). False for local crime, party politics, celebrity, sport results, market tips and similar.
- summary: two sentences on what happened. Use only the headline and excerpt for the facts of the event. Do not invent numbers, names or dates that are not in them.
- why: one or two sentences linking the story to the syllabus: the constitutional article, law, institution, scheme, concept or earlier development a candidate should connect it to. Background knowledge is welcome here, stated as background.
- prelims: up to three short facts worth remembering for the preliminary examination (the body involved, the article or act, the location, what an index measures). Empty when there is nothing factual to note.
- mains: one Mains-style question the story could prompt, in the examination's style (for example, "Critically examine…", "Discuss…"), under 30 words.

For stories marked not relevant, keep the other fields short. Write in plain British English, as Indian newspapers do.`;

let client: Anthropic | null = null;
const inFlight = new Set<string>();

async function noteBatch(stories: Story[]): Promise<Record<string, Brief>> {
  client ??= new Anthropic();
  const input = stories.map(s => ({
    id: s.id,
    headline: s.title,
    outlet: s.source,
    excerpt: s.summary || undefined,
    areas: s.categories.map(c => categoryById[c].label),
  }));

  const response = await client.beta.messages.parse({
    model: MODEL,
    max_tokens: 16000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'medium', format: betaZodOutputFormat(NotesSchema) },
    system: SYSTEM,
    messages: [{ role: 'user', content: JSON.stringify(input) }],
  });

  if (response.stop_reason === 'refusal' || !response.parsed_output) return {};
  const wanted = new Set(stories.map(s => s.id));
  const out: Record<string, Brief> = {};
  for (const n of response.parsed_output.notes) {
    if (!wanted.has(n.id)) continue;
    out[n.id] = { relevant: n.relevant, summary: n.summary, why: n.why, prelims: n.prelims.slice(0, 3), mains: n.mains };
  }
  return out;
}

/** Writes notes for the most relevant stories that have none yet, and saves them under each story's day. */
export async function writeBriefs(stories: Story[]): Promise<number> {
  if (!briefsEnabled()) return 0;
  const todo = stories.filter(s => !inFlight.has(s.id)).sort((a, b) => b.score - a.score).slice(0, PER_RUN);
  if (todo.length === 0) return 0;
  todo.forEach(s => inFlight.add(s.id));

  let written = 0;
  try {
    for (let i = 0; i < todo.length; i += BATCH) {
      const batch = todo.slice(i, i + BATCH);
      let notes: Record<string, Brief>;
      try {
        notes = await noteBatch(batch);
      } catch (err) {
        if (err instanceof Anthropic.AuthenticationError) console.error('[current-affairs] study notes: the Anthropic credentials were refused');
        else if (err instanceof Anthropic.RateLimitError) console.error('[current-affairs] study notes: rate limited, will retry on the next collection');
        else if (err instanceof Anthropic.APIError) console.error(`[current-affairs] study notes: API error ${err.status}: ${err.message}`);
        else console.error('[current-affairs] study notes failed:', err);
        break;
      }
      const byDay = new Map<string, Record<string, Brief>>();
      for (const s of batch) {
        if (!notes[s.id]) continue;
        const d = istDate(new Date(s.publishedAt));
        byDay.set(d, { ...byDay.get(d), [s.id]: notes[s.id] });
      }
      await Promise.all([...byDay].map(([d, n]) => saveBriefs(d, n)));
      written += Object.keys(notes).length;
    }
  } finally {
    todo.forEach(s => inFlight.delete(s.id));
  }
  return written;
}
