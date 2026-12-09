/**
 * Server-only access to the full syllabus, including lesson text.
 * Client components must import from `./meta` instead: importing this file from a
 * client component would ship every lesson to the browser.
 */
import type { LessonWithContent } from './types';
import { lessons as fullLessons, subjects as fullSubjects } from './syllabus';
import { buildMeta } from './derive';
import { meta } from './generated/meta';

export * from './meta';

if (typeof window !== 'undefined') throw new Error('[AI Classes] lib/classes/catalog is server-only; import lib/classes/meta in client components.');

// The client index is generated from the syllabus. Refuse to build with a stale copy.
if (JSON.stringify(buildMeta(fullSubjects, fullLessons)) !== JSON.stringify(meta)) {
  const msg = '[AI Classes] lib/classes/generated/meta.ts is out of date. Run `npm run gen:classes`.';
  if (process.env.NODE_ENV === 'production') throw new Error(msg);
  console.warn(msg);
}

const fullById = new Map(fullLessons.map(l => [l.id, l]));

/** The full lesson, with its text, for a lesson that has content. Pass the result to client components as a prop. */
export function getLessonWithContent(id: string): LessonWithContent | undefined {
  const l = fullById.get(id);
  if (!l?.content || l.status !== 'available') return undefined;
  const m = buildMeta([], [l]).lessons[0];
  return { ...m, description: l.description, objectives: l.objectives, content: l.content };
}
