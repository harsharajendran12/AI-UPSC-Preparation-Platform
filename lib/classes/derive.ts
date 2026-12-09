/**
 * Pure helpers shared by the server catalog and the client-safe index.
 * Nothing here imports lesson data, so it is safe to use from client components.
 */
import type { ClassesMeta, FormatId, FormatMeta, Lesson, LessonMeta, Subject } from './types';

export const formats: Record<FormatId, FormatMeta> = {
  video: { id: 'video', label: 'Video class', plural: 'Video classes', icon: 'film', verb: 'Watch', description: 'A structured class with chapters, captions and on-screen notes.' },
  animation: { id: 'animation', label: 'Animated explanation', plural: 'Animated explanations', icon: 'wand', verb: 'Watch', description: 'Step-by-step visual sequences for processes and timelines.' },
  audio: { id: 'audio', label: 'Audio lesson', plural: 'Audio lessons', icon: 'headphones', verb: 'Listen', description: 'The full lesson as narration, with a synchronised transcript.' },
  podcast: { id: 'podcast', label: 'Podcast', plural: 'Podcasts', icon: 'mic', verb: 'Listen', description: 'A conversation with an expert that adds perspective.' },
  story: { id: 'story', label: 'Educational story', plural: 'Educational stories', icon: 'feather', verb: 'Read', description: 'A short narrative that anchors concepts in a human scene.' },
  mnemonic: { id: 'mnemonic', label: 'Memory technique', plural: 'Music & memory techniques', icon: 'music', verb: 'Practise', description: 'Mnemonics and rhythmic lines that make facts easier to recall.' },
};

export const formatOrder: FormatId[] = ['video', 'animation', 'audio', 'podcast', 'story', 'mnemonic'];

/** Formats are derived from the content that actually exists, so a format is never shown without sample content. */
export function computeFormats(lesson: Lesson): FormatId[] {
  const c = lesson.content;
  if (!c || lesson.status !== 'available') return [];
  const has: Record<FormatId, boolean> = {
    video: c.segments.length > 0,
    animation: !!c.scenes?.length,
    audio: c.segments.length > 0,
    podcast: !!c.dialogue,
    story: !!c.story,
    mnemonic: !!c.memory,
  };
  return formatOrder.filter(f => has[f]);
}

const words = (s: string) => s.trim().split(/\s+/).length;

/** Duration of a format in seconds (reading time for text formats). */
export function computeFormatSeconds(lesson: Lesson, format: FormatId): number {
  const c = lesson.content;
  if (!c) return 0;
  switch (format) {
    case 'video':
    case 'audio':
      return c.segments.reduce((sum, s) => sum + s.seconds, 0);
    case 'animation':
      return (c.scenes?.length ?? 0) * 45;
    case 'podcast':
      return Math.round((c.dialogue?.lines.reduce((n, l) => n + words(l.text), 0) ?? 0) / 2.4) + 40;
    case 'story':
      return Math.round(((c.story?.parts.reduce((n, p) => n + words(p.text), 0) ?? 0) / 200) * 60);
    case 'mnemonic':
      return 180;
  }
}

/** The client-safe summary of a lesson: everything lists and progress need, without the lesson text. */
export function toMeta(lesson: Lesson): LessonMeta {
  const f = computeFormats(lesson);
  return {
    id: lesson.id, subjectId: lesson.subjectId, chapterId: lesson.chapterId, topicId: lesson.topicId,
    title: lesson.title, level: lesson.level, status: f.length ? lesson.status : 'preparing', relatedLessonIds: lesson.relatedLessonIds,
    formats: f,
    seconds: Object.fromEntries(f.map(id => [id, computeFormatSeconds(lesson, id)])),
    ideas: lesson.content?.segments.length ?? 0,
  };
}

export const buildMeta = (subjects: Subject[], lessons: Lesson[]): ClassesMeta => ({ subjects, lessons: lessons.map(toMeta) });

/** Segment start times in seconds. */
export const segmentStarts = (lesson: { content?: Pick<NonNullable<Lesson['content']>, 'segments'> }) => {
  let t = 0;
  return (lesson.content?.segments ?? []).map(s => { const start = t; t += s.seconds; return start; });
};

// ——— URLs ——————————————————————————————————————————————————————————
export const classesHref = '/classes';
export const subjectHref = (subjectId: string) => `/classes/${subjectId}`;
export const chapterHref = (subjectId: string, chapterId: string) => `/classes/${subjectId}/${chapterId}`;
export const lessonHref = (lessonId: string) => `/classes/lesson/${lessonId}`;
export const learnHref = (lessonId: string, format: FormatId = 'video') => `/classes/lesson/${lessonId}/learn/${format}`;
export const teachHref = (lessonId: string) => `/classes/lesson/${lessonId}/teach`;
export const sessionHref = (sessionId: string) => `/classes/session/${sessionId}`;

// ——— Formatting ——————————————————————————————————————————————————————
export function formatDuration(seconds: number) {
  const m = Math.round(seconds / 60);
  if (m < 1) return '1 min';
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}

export function clock(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
