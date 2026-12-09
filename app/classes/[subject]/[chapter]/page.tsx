import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/icons';
import { Breadcrumbs, Container, SubjectGlyph } from '@/components/classes/primitives';
import { GroupProgress } from '@/components/classes/progress-bits';
import { TopicBlock } from '@/components/classes/syllabus';
import { accentStyles } from '@/lib/modules';
import { resolveSyllabusItem } from '@/lib/classes/syllabus-items';
import { chapterHref, getChapter, getLesson, getSubject, lessonsInChapter, subjectHref, subjects } from '@/lib/classes/catalog';

type Params = { subject: string; chapter: string };

export function generateStaticParams() {
  return subjects.flatMap(s => s.chapters.map(c => ({ subject: s.id, chapter: c.id })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const p = await params;
  return { title: `${getChapter(p.subject, p.chapter)?.title ?? 'Chapter'} · AI Classes · Sutra` };
}

export default async function ChapterPage({ params }: { params: Promise<Params> }) {
  const p = await params;
  const subject = getSubject(p.subject);
  const chapter = getChapter(p.subject, p.chapter);
  if (!subject || !chapter) notFound();

  const a = accentStyles[subject.accent];
  const index = subject.chapters.findIndex(c => c.id === chapter.id);
  const prev = subject.chapters[index - 1];
  const next = subject.chapters[index + 1];
  const syllabusItems = [...new Set(chapter.topics.flatMap(t => t.syllabus))].map(resolveSyllabusItem);

  return (
    <Container className="space-y-6">
      <Breadcrumbs items={[{ label: 'AI Classes', href: '/classes' }, { label: subject.name, href: subjectHref(subject.id) }, { label: chapter.title }]} />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Chapter navigation */}
        <nav aria-label={`${subject.name} chapters`} className="order-2 lg:order-1">
          <div className="lg:sticky lg:top-24">
            <Link href={subjectHref(subject.id)} className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-white">
              <SubjectGlyph subject={subject} size="sm" />
              <span className="text-[13.5px] font-semibold text-ink">{subject.name}</span>
            </Link>
            <ol className="mt-3 space-y-0.5 border-l border-line pl-3">
              {subject.chapters.map(c => {
                const active = c.id === chapter.id;
                return (
                  <li key={c.id}>
                    <Link href={chapterHref(subject.id, c.id)} aria-current={active ? 'page' : undefined}
                      className={`flex items-baseline gap-2 rounded-lg px-2.5 py-2 text-[13px] transition ${active ? `bg-white font-semibold text-ink shadow-card` : 'text-muted hover:text-ink'}`}>
                      <span className={`tabular-nums text-[11px] font-semibold ${active ? a.text : 'text-subtle'}`}>{String(c.number).padStart(2, '0')}</span>
                      {c.title}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </nav>

        <div className="order-1 min-w-0 space-y-5 lg:order-2">
          <header className="animate-fade-up">
            <div className={`text-[12px] font-semibold uppercase tracking-[.14em] ${a.text}`}>Chapter {String(chapter.number).padStart(2, '0')}</div>
            <h1 className="mt-1 font-display text-[30px] font-medium leading-tight tracking-[-.02em] md:text-[38px]">{chapter.title}</h1>
            <p className="mt-2 max-w-[620px] text-[14px] leading-relaxed text-muted">{chapter.summary}</p>
            <div className="mt-4 max-w-[360px]"><GroupProgress lessons={lessonsInChapter(subject.id, chapter.id)} tone={a.bar} /></div>
          </header>

          <section className="card divide-y divide-line px-2 py-1 md:px-4">
            {chapter.topics.map(t => <TopicBlock key={t.id} topic={t} lessons={t.lessonIds.map(id => getLesson(id)!)} />)}
          </section>

          <section aria-label="Official syllabus covered" className="rounded-2xl border border-line bg-white/60 p-4 md:p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="eyebrow">Official syllabus covered</div>
              <Link href="/classes/syllabus" className="text-[12px] font-semibold text-brand">All papers</Link>
            </div>
            <ul className="mt-2 space-y-1.5">
              {syllabusItems.map(item => (
                <li key={item.id} className="flex gap-2 text-[12.5px] leading-relaxed text-muted">
                  <span className="shrink-0 font-semibold text-ink">{item.label}</span><span>{item.text}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-wrap justify-between gap-3">
            {prev ? (
              <Link href={chapterHref(subject.id, prev.id)} className="btn-ghost"><Icon name="back" size={15} /> {prev.title}</Link>
            ) : <span />}
            {next && <Link href={chapterHref(subject.id, next.id)} className="btn-ghost">{next.title} <Icon name="arrow" size={15} /></Link>}
          </div>
        </div>
      </div>
    </Container>
  );
}
