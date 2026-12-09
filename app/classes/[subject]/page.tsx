import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/icons';
import { Breadcrumbs, Container, DemoNote, SubjectGlyph, Tag } from '@/components/classes/primitives';
import { SubjectProgressRing, SyllabusExplorer } from '@/components/classes/syllabus';
import { resolveSyllabusItem } from '@/lib/classes/syllabus-items';
import { accentStyles } from '@/lib/modules';
import { formatDuration, getLessonContext, getSubject, isAvailable, lessonHref, lessonSeconds, lessonsInSubject, subjects, subjectStats, teachHref } from '@/lib/classes/catalog';

export function generateStaticParams() {
  return subjects.map(s => ({ subject: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params;
  return { title: `${getSubject(subject)?.name ?? 'Subject'} · AI Classes · Sutra` };
}

export default async function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject: id } = await params;
  const subject = getSubject(id);
  if (!subject) notFound();

  const st = subjectStats(subject);
  const a = accentStyles[subject.accent];
  const ready = lessonsInSubject(subject.id).filter(isAvailable);
  const syllabusItems = [...new Set(subject.chapters.flatMap(c => c.topics.flatMap(t => t.syllabus)))].map(resolveSyllabusItem);

  return (
    <Container className="space-y-8">
      <Breadcrumbs items={[{ label: 'AI Classes', href: '/classes' }, { label: subject.name }]} />

      <header className="relative animate-fade-up overflow-hidden rounded-3xl border border-line bg-white shadow-card">
        <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${a.gradient}`} />
        <div className="grid gap-6 p-5 md:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div className="flex gap-4 md:gap-5">
            <SubjectGlyph subject={subject} size="lg" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                {subject.papers.map(p => <Tag key={p}>{p}</Tag>)}
                {subject.stage.map(s => <Tag key={s} className="bg-white text-muted ring-line">{s}</Tag>)}
              </div>
              <h1 className="mt-2 font-display text-[30px] font-medium leading-tight tracking-[-.02em] md:text-[40px]">{subject.name}</h1>
              <p className="mt-2 max-w-[620px] text-[14px] leading-relaxed text-muted">{subject.overview}</p>
              <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[12.5px]">
                <div><dt className="inline text-muted">Chapters </dt><dd className="inline font-semibold text-ink">{st.chapters}</dd></div>
                <div><dt className="inline text-muted">Topics </dt><dd className="inline font-semibold text-ink">{st.topics}</dd></div>
                <div><dt className="inline text-muted">Lessons ready </dt><dd className="inline font-semibold text-ink">{st.available} of {st.lessons}</dd></div>
              </dl>
            </div>
          </div>
          <div className="border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"><SubjectProgressRing subject={subject} /></div>
        </div>
      </header>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
        <SyllabusExplorer subject={subject} />

        <aside className="space-y-4 xl:pt-[88px]">
          <section className="rounded-2xl bg-night p-5 text-white">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.14em] text-white/50"><Icon name="spark" size={14} className="text-saffron-400" /> Learn live</div>
            <p className="mt-2 text-[13px] leading-relaxed text-white/70">Pick a ready lesson and an AI teacher will walk you through it, one idea at a time.</p>
            {ready.length ? (
              <ul className="mt-4 space-y-1.5">
                {ready.slice(0, 6).map(l => (
                  <li key={l.id}>
                    <Link href={teachHref(l.id)} className="group flex items-center gap-3 rounded-xl bg-white/[.05] px-3 py-2.5 ring-1 ring-white/10 transition hover:bg-white/10">
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] font-semibold">{l.title}</span>
                        <span className="block text-[11px] text-white/45">{getLessonContext(l).topic.title}</span>
                      </span>
                      <Icon name="arrow" size={14} className="text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:text-saffron-400" />
                    </Link>
                  </li>
                ))}
                {ready.length > 6 && <li className="px-1 pt-1 text-[11.5px] text-white/45">+ {ready.length - 6} more — open any lesson to learn it live.</li>}
              </ul>
            ) : <p className="mt-4 rounded-xl bg-white/[.05] p-3 text-[12px] text-white/55">Live teaching becomes available when this subject’s first lessons are ready.</p>}
          </section>
          {ready.length > 0 && (
            <section className="card p-5">
              <div className="eyebrow">Start with</div>
              <Link href={lessonHref(ready[0].id)} className="group mt-2 block">
                <span className="block text-[14.5px] font-semibold leading-snug text-ink group-hover:text-brand">{ready[0].title}</span>
                <span className="mt-1 block text-[12px] text-muted">{ready[0].level} · {formatDuration(lessonSeconds(ready[0]))}</span>
              </Link>
            </section>
          )}
          <section className="card p-5">
            <div className="eyebrow">Official syllabus</div>
            <ul className="mt-2 space-y-2">
              {syllabusItems.map(item => (
                <li key={item.id} className="text-[12.5px] leading-relaxed text-muted"><span className="mr-1.5 font-semibold text-ink">{item.label}</span>{item.text}</li>
              ))}
            </ul>
            <Link href="/classes/syllabus" className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand">Full syllabus coverage <Icon name="arrow" size={13} /></Link>
          </section>
          <DemoNote>Chapters follow the official UPSC syllabus. Lessons are draft teaching material and should be reviewed against standard sources.</DemoNote>
        </aside>
      </div>
    </Container>
  );
}
