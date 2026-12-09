/**
 * Client-safe queries over the syllabus. This module holds lesson *metadata* only
 * (titles, formats, durations), generated from the full syllabus by
 * `npm run gen:classes`. Lesson text stays on the server (see catalog.ts) and reaches
 * the browser only as props of the one lesson being viewed.
 */
import type { FormatId, LessonMeta, Subject } from './types';
import { meta } from './generated/meta';

export * from './derive';

export const subjects: Subject[] = meta.subjects;
export const lessons: LessonMeta[] = meta.lessons;

const lessonById = new Map(lessons.map(l => [l.id, l]));
const subjectById = new Map(subjects.map(s => [s.id, s]));

export const getSubject = (id: string) => subjectById.get(id);
export const getLesson = (id: string) => lessonById.get(id);
export const getChapter = (subjectId: string, chapterId: string) => getSubject(subjectId)?.chapters.find(c => c.id === chapterId);

export function getLessonContext(lesson: Pick<LessonMeta, 'subjectId' | 'chapterId' | 'topicId'>) {
  const subject = getSubject(lesson.subjectId)!;
  const chapter = subject.chapters.find(c => c.id === lesson.chapterId)!;
  const topic = chapter.topics.find(t => t.id === lesson.topicId)!;
  return { subject, chapter, topic };
}

export const isAvailable = (lesson: LessonMeta) => lesson.status === 'available' && lesson.formats.length > 0;

/** Lessons in syllabus order (subject → chapter → topic). */
export const orderedLessons: LessonMeta[] = subjects.flatMap(s => s.chapters.flatMap(c => c.topics.flatMap(t => t.lessonIds.map(id => lessonById.get(id)!))));
export const availableLessons = orderedLessons.filter(isAvailable);

export const lessonsInSubject = (subjectId: string) => orderedLessons.filter(l => l.subjectId === subjectId);
export const lessonsInChapter = (subjectId: string, chapterId: string) => orderedLessons.filter(l => l.subjectId === subjectId && l.chapterId === chapterId);

export const lessonFormats = (lesson: LessonMeta): FormatId[] => lesson.formats;
export const formatSeconds = (lesson: LessonMeta, format: FormatId) => lesson.seconds[format] ?? 0;
export const lessonSeconds = (lesson: LessonMeta) => formatSeconds(lesson, 'video');

export function adjacentLessons(lesson: LessonMeta) {
  const i = availableLessons.findIndex(l => l.id === lesson.id);
  return { prev: i > 0 ? availableLessons[i - 1] : undefined, next: i >= 0 && i < availableLessons.length - 1 ? availableLessons[i + 1] : undefined };
}

export const relatedLessons = (lesson: LessonMeta) => lesson.relatedLessonIds.map(getLesson).filter((l): l is LessonMeta => !!l);

export function subjectStats(subject: Subject) {
  const all = lessonsInSubject(subject.id);
  return {
    chapters: subject.chapters.length,
    topics: subject.chapters.reduce((n, c) => n + c.topics.length, 0),
    lessons: all.length,
    available: all.filter(isAvailable).length,
  };
}

export const lessonsByFormat = (format: FormatId) => availableLessons.filter(l => l.formats.includes(format));
