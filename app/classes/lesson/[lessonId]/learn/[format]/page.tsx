import { notFound } from 'next/navigation';
import { LearnView } from '@/components/classes/learn-view';
import { availableLessons, formats, getLesson, getLessonWithContent, lessonFormats } from '@/lib/classes/catalog';
import type { FormatId } from '@/lib/classes/types';

type Params = { lessonId: string; format: string };

export function generateStaticParams() {
  return availableLessons.flatMap(l => lessonFormats(l).map(format => ({ lessonId: l.id, format })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const p = await params;
  const lesson = getLesson(p.lessonId);
  const format = formats[p.format as FormatId];
  return { title: lesson && format ? `${lesson.title} · ${format.label} · Sutra` : 'Lesson · Sutra' };
}

export default async function LearnPage({ params }: { params: Promise<Params> }) {
  const p = await params;
  const lesson = getLessonWithContent(p.lessonId);
  if (!lesson || !lessonFormats(lesson).includes(p.format as FormatId)) notFound();
  return <LearnView lesson={lesson} format={p.format as FormatId} />;
}
