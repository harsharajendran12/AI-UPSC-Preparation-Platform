import { notFound } from 'next/navigation';
import { TeachingRoom } from '@/components/classes/teach/teaching-room';
import { availableLessons, getLesson, getLessonWithContent } from '@/lib/classes/catalog';

export function generateStaticParams() {
  return availableLessons.map(l => ({ lessonId: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  return { title: `Live teaching · ${getLesson(lessonId)?.title ?? 'Lesson'} · Sutra` };
}

export default async function TeachPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  const lesson = getLessonWithContent(lessonId);
  if (!lesson) notFound();
  return <TeachingRoom lesson={lesson} />;
}
