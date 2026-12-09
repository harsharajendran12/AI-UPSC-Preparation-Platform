/**
 * AI Classes — core content model.
 *
 * The syllabus is a tree: Subject → Chapter → Topic → Lesson.
 * A Lesson is one learning unit. It can be taught through several formats
 * (video, audio, story …), and every format draws on the same lesson content,
 * so the prepared classes and the live AI teacher always share one context.
 *
 * Everything here is plain serialisable data so it can later be served by a CMS or API.
 */
import type { Accent } from '@/lib/modules';

/**
 * Paper tags shown on subjects. GS I–IV are Mains General Studies papers; CSAT is Prelims Paper II;
 * Qualifying is Mains Papers A and B; Interview is the Personality Test; Optional is Mains Papers VI–VII.
 */
export type GSPaper = 'GS I' | 'GS II' | 'GS III' | 'GS IV' | 'CSAT' | 'Essay' | 'Qualifying' | 'Interview' | 'Optional';

export type FormatId = 'video' | 'animation' | 'audio' | 'podcast' | 'story' | 'mnemonic';

export type LessonStatus = 'available' | 'preparing';

export type Subject = {
  id: string; // URL slug
  name: string;
  shortName: string;
  papers: GSPaper[];
  stage: ('Prelims' | 'Mains' | 'Interview')[];
  accent: Accent;
  icon: string;
  tagline: string;
  overview: string;
  chapters: Chapter[];
};

export type Chapter = {
  id: string; // URL slug, unique within the subject
  number: number;
  title: string;
  summary: string;
  topics: Topic[];
};

export type Topic = {
  id: string; // globally unique
  title: string;
  summary: string;
  /** Ids of the official UPSC syllabus items this topic covers (see official-syllabus.ts). */
  syllabus: string[];
  lessonIds: string[];
};

/** One section of the prepared lesson. Drives video chapters, audio transcript and the AI teacher's plan. */
export type LessonSegment = {
  id: string;
  title: string;
  /** Length in seconds. Segment start times are derived from the running total. */
  seconds: number;
  /** What the teacher says — used as captions, audio transcript and the detailed explanation. */
  narration: string;
  /** On-screen points for this segment. */
  points: string[];
  /** The same idea in plain language. */
  simple: string;
  /** A concrete illustration. */
  example: string;
  /** How the exam tends to approach this idea. */
  exam: string;
};

export type AnimationScene = { title: string; caption: string; diagram: { label: string; note?: string }[] };

export type DialogueLine = { speaker: 'host' | 'guest'; text: string };

export type StoryPart = { title: string; text: string; concept: string };

export type MemoryAid = { technique: string; device: string; lines: string[]; explanation: string };

export type Definition = { term: string; meaning: string };

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answer: number; // index into options
  explanation: string;
};

export type Comparison = { title: string; columns: [string, string]; rows: { aspect: string; values: [string, string] }[] };

export type FAQ = { keywords: string[]; question: string; answer: string };

export type LessonContent = {
  segments: LessonSegment[];
  scenes?: AnimationScene[];
  dialogue?: { title: string; host: string; guest: string; lines: DialogueLine[] };
  story?: { title: string; parts: StoryPart[] };
  memory?: MemoryAid;
  notes: {
    concepts: { heading: string; body: string }[];
    definitions: Definition[];
    takeaways: string[];
  };
  summary: { recap: string; mainIdeas: string[]; facts: string[] };
  keyPoints: {
    dates: { when: string; what: string }[];
    provisions: { ref: string; what: string }[];
    terms: Definition[];
    examples: string[];
  };
  quiz: QuizQuestion[];
  compare: Comparison;
  faqs: FAQ[];
};

export type Lesson = {
  id: string; // globally unique, used in URLs
  subjectId: string;
  chapterId: string;
  topicId: string;
  title: string;
  description: string;
  objectives: string[];
  level: 'Foundation' | 'Intermediate' | 'Advanced';
  status: LessonStatus;
  relatedLessonIds: string[];
  /** Present only when sample content has been written for the lesson. */
  content?: LessonContent;
};

/** What lists, progress and navigation need about a lesson, without its text (client-safe). */
export type LessonMeta = Pick<Lesson, 'id' | 'subjectId' | 'chapterId' | 'topicId' | 'title' | 'level' | 'status' | 'relatedLessonIds'> & {
  formats: FormatId[];
  /** Duration of each available format in seconds. */
  seconds: Partial<Record<FormatId, number>>;
  /** Number of segments ("ideas") in the lesson. */
  ideas: number;
};

/** A lesson with its text, passed from a server page to the client views of that one lesson. */
export type LessonWithContent = LessonMeta & Pick<Lesson, 'description' | 'objectives'> & { content: LessonContent };

export type ClassesMeta = { subjects: Subject[]; lessons: LessonMeta[] };

export type FormatMeta = {
  id: FormatId;
  label: string;
  plural: string;
  icon: string;
  verb: string;
  description: string;
};
