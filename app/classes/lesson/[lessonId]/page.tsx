import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/icons';
import { Breadcrumbs, Container, DemoNote, FormatIcons, SubjectGlyph, Tag } from '@/components/classes/primitives';
import { LearningChoice, LessonStatusBanner } from '@/components/classes/lesson-detail';
import { LessonRow } from '@/components/classes/syllabus';
import { chapterHref, formatDuration, getLesson, getLessonContext, getLessonWithContent, learnHref, lessonFormats, lessons, lessonSeconds, relatedLessons, subjectHref } from '@/lib/classes/catalog';

export function generateStaticParams() {
  return lessons.map(l => ({ lessonId: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  return { title: `${getLesson(lessonId)?.title ?? 'Lesson'} · AI Classes · Sutra` };
}

export default async function LessonPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  const meta = getLesson(lessonId);
  if (!meta) notFound();
  const lesson = getLessonWithContent(lessonId);
  const { subject, chapter, topic } = getLessonContext(meta);
  const crumbs = [
    { label: 'AI Classes', href: '/classes' },
    { label: subject.name, href: subjectHref(subject.id) },
    { label: chapter.title, href: chapterHref(subject.id, chapter.id) },
    { label: meta.title },
  ];
  const siblings = topic.lessonIds.map(id => getLesson(id)!).filter(l => l.id !== meta.id);
  const related = [...siblings, ...relatedLessons(meta).filter(r => !siblings.some(s => s.id === r.id))];

  if (!lesson) {
    return (
      <Container className="space-y-6">
        <Breadcrumbs items={crumbs} />
        <div className="card mx-auto max-w-[640px] p-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-canvas text-subtle"><Icon name="clock" size={22} /></span>
          <div className="eyebrow mt-5">{subject.name} · {topic.title}</div>
          <h1 className="mt-2 font-display text-[28px] font-medium tracking-[-.01em]">{meta.title}</h1>
          <p className="mx-auto mt-2 max-w-[440px] text-[13.5px] leading-relaxed text-muted">This lesson is being prepared. Its classes, notes and live teaching will appear here once the content is ready.</p>
          <Link href={chapterHref(subject.id, chapter.id)} className="btn-ghost mx-auto mt-6"><Icon name="back" size={15} /> Back to {chapter.title}</Link>
        </div>
      </Container>
    );
  }

  const c = lesson.content;
  const materials = [
    { label: 'Lesson notes', meta: `${c.notes.concepts.length} concepts · ${c.notes.definitions.length} definitions`, hash: 'notes', icon: 'notes' },
    { label: 'Summary', meta: `${c.summary.mainIdeas.length} main ideas`, hash: 'summary', icon: 'list' },
    { label: 'Important points', meta: `${c.keyPoints.dates.length} dates · ${c.keyPoints.provisions.length + c.keyPoints.terms.length} terms and provisions`, hash: 'points', icon: 'bookmark' },
    { label: 'Understanding check', meta: `${c.quiz.length} questions`, hash: 'check', icon: 'target' },
  ];

  return (
    <Container className="space-y-8">
      <Breadcrumbs items={crumbs} />

      <header className="grid animate-fade-up gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div>
          <div className="flex items-center gap-3">
            <SubjectGlyph subject={subject} size="sm" />
            <span className="text-[12.5px] font-semibold text-muted">{subject.name} · Ch {chapter.number} · {topic.title}</span>
          </div>
          <h1 className="mt-3 font-display text-[32px] font-medium leading-[1.08] tracking-[-.02em] md:text-[44px]">{lesson.title}</h1>
          <p className="mt-3 max-w-[660px] text-[15px] leading-relaxed text-muted">{lesson.description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Tag><Icon name="clock" size={12} /> {formatDuration(lessonSeconds(lesson))}</Tag>
            <Tag>{lesson.level}</Tag>
            <Tag className="bg-saffron-50 text-saffron-600 ring-saffron-100">Draft lesson</Tag>
            <FormatIcons ids={lessonFormats(lesson)} className="ml-1" />
          </div>
          <div className="mt-5"><LessonStatusBanner lesson={lesson} /></div>
        </div>
        <section aria-labelledby="objectives-title" className="rounded-2xl border border-line bg-white/70 p-5">
          <h2 id="objectives-title" className="eyebrow">By the end you will be able to</h2>
          <ol className="mt-3 space-y-2.5">
            {lesson.objectives.map((o, i) => (
              <li key={o} className="flex gap-3 text-[13px] leading-snug text-ink">
                <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[10.5px] font-bold text-brand">{i + 1}</span>{o}
              </li>
            ))}
          </ol>
        </section>
      </header>

      <LearningChoice lesson={lesson} />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section aria-labelledby="materials-title" className="card overflow-hidden">
          <div className="border-b border-line px-5 py-4 md:px-6">
            <div className="eyebrow">Lesson materials</div>
            <h2 id="materials-title" className="mt-1 text-[16px] font-semibold">Notes and assessment</h2>
          </div>
          <ul className="grid grid-cols-[minmax(0,1fr)] gap-2 p-3 sm:grid-cols-2">
            {materials.map(m => (
              <li key={m.hash}>
                <Link href={`${learnHref(lesson.id, lessonFormats(lesson)[0])}#${m.hash}`} className="group flex h-full items-start gap-3 rounded-xl p-3 transition-colors hover:bg-canvas">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-canvas text-muted group-hover:text-brand"><Icon name={m.icon} size={16} /></span>
                  <span className="min-w-0">
                    <span className="block text-[13.5px] font-semibold text-ink group-hover:text-brand">{m.label}</span>
                    <span className="block text-[11.5px] text-muted">{m.meta}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="related-title" className="card overflow-hidden">
          <div className="border-b border-line px-5 py-4 md:px-6">
            <div className="eyebrow">Related learning</div>
            <h2 id="related-title" className="mt-1 text-[16px] font-semibold">Connected topics</h2>
          </div>
          <ul className="p-2">{related.map(r => <li key={r.id}><LessonRow lesson={r} compact /></li>)}</ul>
        </section>
      </div>

      <DemoNote>Draft lesson prepared for this app and mapped to the official UPSC syllabus. Check facts against standard sources before relying on them for the examination.</DemoNote>
    </Container>
  );
}
