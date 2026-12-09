/**
 * Compact lesson authoring format.
 *
 * Most lessons are written as short tuples and expanded here into a full `Lesson`, so that every
 * lesson in the syllabus gets the same structure: chaptered video/audio script, notes, summary,
 * important points, an understanding check, a comparison and prepared answers for the AI teacher.
 */
import type { Lesson } from '../types';

/** [title, narration, points, simple, example, exam] */
export type Seg = [string, string, string[], string, string, string];
/** [prompt, options, answerIndex, explanation] */
export type Q = [string, string[], number, string];

export type CompactLesson = {
  id: string;
  /** [subjectId, chapterId, topicId] */
  at: [string, string, string];
  title: string;
  description: string;
  level?: Lesson['level'];
  objectives: string[];
  segments: Seg[];
  terms: [string, string][];
  facts: string[];
  dates?: [string, string][];
  provisions?: [string, string][];
  examples?: string[];
  quiz: Q[];
  compare: [string, [string, string], [string, string, string][]];
  faqs: [string[], string, string][];
  recap: string;
  related?: string[];
};

const SEGMENT_SECONDS = [270, 300, 290, 280];

export function expand(c: CompactLesson): Lesson {
  const [subjectId, chapterId, topicId] = c.at;
  return {
    id: c.id, subjectId, chapterId, topicId,
    title: c.title, description: c.description, objectives: c.objectives,
    level: c.level ?? 'Foundation', status: 'available', relatedLessonIds: c.related ?? [],
    content: {
      segments: c.segments.map(([title, narration, points, simple, example, exam], i) => ({
        id: `s${i + 1}`, title, seconds: SEGMENT_SECONDS[i % SEGMENT_SECONDS.length], narration, points, simple, example, exam,
      })),
      notes: {
        concepts: c.segments.map(([heading, body]) => ({ heading, body })),
        definitions: c.terms.map(([term, meaning]) => ({ term, meaning })),
        takeaways: c.segments.map(s => s[2][0]),
      },
      summary: { recap: c.recap, mainIdeas: c.segments.map(s => s[0]), facts: c.facts },
      keyPoints: {
        dates: (c.dates ?? []).map(([when, what]) => ({ when, what })),
        provisions: (c.provisions ?? []).map(([ref, what]) => ({ ref, what })),
        terms: c.terms.map(([term, meaning]) => ({ term, meaning })),
        examples: c.examples ?? [],
      },
      quiz: c.quiz.map(([prompt, options, answer, explanation], i) => ({ id: `${c.id}-q${i + 1}`, prompt, options, answer, explanation })),
      compare: { title: c.compare[0], columns: c.compare[1], rows: c.compare[2].map(([aspect, a, b]) => ({ aspect, values: [a, b] as [string, string] })) },
      faqs: c.faqs.map(([keywords, question, answer]) => ({ keywords, question, answer })),
    },
  };
}
