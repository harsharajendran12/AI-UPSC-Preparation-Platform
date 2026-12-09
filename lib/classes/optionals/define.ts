/**
 * Helpers for optional-subject classes (Main examination Papers VI and VII).
 *
 * Each optional subject is a Classes subject whose topics cover units of the official
 * optional syllabus (`optional-syllabus.ts`). Lessons name their topic; the subject and
 * chapter are filled in here, so a lesson cannot point at the wrong place.
 */
import type { Accent } from '@/lib/modules';
import type { GSPaper, Lesson, Subject } from '../types';
import { expand, type CompactLesson } from '../content/compact';
import { getOptionalSubject } from '../optional-syllabus';

/** [official unit id(s), topic id, topic title, summary] */
export type OptTopic = [string | string[], string, string, string];
export type OptChapter = { id: string; title: string; summary: string; topics: OptTopic[] };
export type OptionalSpec = {
  /** Id in optional-syllabus.ts; also used as the Classes subject id. */
  id: string;
  name: string;
  shortName: string;
  accent: Accent;
  icon: string;
  tagline: string;
  overview: string;
  chapters: OptChapter[];
};
export type OptLesson = Omit<CompactLesson, 'at'> & { topic: string };

export type OptionalModule = {
  subject: Omit<Subject, 'chapters'> & { chapters: { id: string; title: string; summary: string; topics: { id: string; title: string; summary: string; syllabus: string[] }[] }[] };
  lessons: Lesson[];
};

export function defineOptional(spec: OptionalSpec, lessons: OptLesson[]): OptionalModule {
  if (!getOptionalSubject(spec.id)) throw new Error(`[AI Classes optional] Unknown optional subject "${spec.id}".`);
  const where = new Map<string, [string, string, string]>();
  for (const c of spec.chapters) for (const [, topicId] of c.topics) where.set(topicId, [spec.id, c.id, topicId]);
  const papers: GSPaper[] = ['Optional'];
  return {
    subject: {
      id: spec.id, name: spec.name, shortName: spec.shortName, papers, stage: ['Mains'], accent: spec.accent, icon: spec.icon,
      tagline: spec.tagline, overview: spec.overview,
      chapters: spec.chapters.map(c => ({
        id: c.id, title: c.title, summary: c.summary,
        topics: c.topics.map(([units, id, title, summary]) => ({ id, title, summary, syllabus: Array.isArray(units) ? units : [units] })),
      })),
    },
    lessons: lessons.map(({ topic, ...rest }) => {
      const at = where.get(topic);
      if (!at) throw new Error(`[AI Classes optional] Lesson "${rest.id}" names unknown topic "${topic}" in ${spec.id}.`);
      return expand({ ...rest, at });
    }),
  };
}
