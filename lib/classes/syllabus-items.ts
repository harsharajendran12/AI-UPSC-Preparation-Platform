/** Resolves any syllabus id — a compulsory-paper item or an optional-subject unit — for display. */
import { getSyllabusItem } from './official-syllabus';
import { getOptionalUnit } from './optional-syllabus';

export type ResolvedSyllabusItem = { id: string; text: string; label: string; href: string };

export function resolveSyllabusItem(id: string): ResolvedSyllabusItem {
  const item = getSyllabusItem(id);
  if (item) return { id, text: item.text, label: item.paper.short, href: `/classes/syllabus#${item.paper.id}` };
  const unit = getOptionalUnit(id);
  if (unit) return { id, text: unit.heading ? `${unit.heading} — ${unit.text}` : unit.text, label: `Paper ${unit.paper === 1 ? 'I' : 'II'}`, href: `/classes/syllabus/optional/${unit.subject.id}` };
  throw new Error(`[AI Classes] Unknown syllabus id "${id}"`);
}
