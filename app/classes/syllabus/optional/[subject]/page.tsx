import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/icons';
import { Breadcrumbs, Container, DemoNote } from '@/components/classes/primitives';
import { LessonStatusMark } from '@/components/classes/progress-bits';
import { getLesson, lessonHref, subjectHref } from '@/lib/classes/catalog';
import { coverage } from '@/lib/classes/syllabus';
import { getOptionalSubject, optionalSubjects } from '@/lib/classes/optional-syllabus';

type Params = { subject: string };

export function generateStaticParams() {
  return optionalSubjects.map(s => ({ subject: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { subject } = await params;
  return { title: `${getOptionalSubject(subject)?.name ?? 'Optional subject'} · Optional syllabus · Sutra` };
}

export default async function OptionalSyllabusPage({ params }: { params: Promise<Params> }) {
  const { subject: id } = await params;
  const subject = getOptionalSubject(id);
  if (!subject) notFound();
  const units = subject.papers.flatMap(p => p.units);
  const taught = units.filter(u => coverage.has(u.id)).length;
  const classSubjectId = [...new Set(units.flatMap(u => (coverage.get(u.id) ?? []).map(t => t.subjectId)))][0];

  return (
    <Container className="space-y-8">
      <Breadcrumbs items={[{ label: 'AI Classes', href: '/classes' }, { label: 'Official syllabus', href: '/classes/syllabus#optional' }, { label: subject.name }]} />

      <header className="animate-fade-up">
        <div className="eyebrow">Optional subject · Main examination Papers VI and VII</div>
        <h1 className="mt-2 font-display text-[32px] font-medium leading-tight tracking-[-.02em] md:text-[44px]">{subject.name}</h1>
        <p className="mt-3 max-w-[640px] text-[14px] leading-relaxed text-muted">
          The official syllabus in {units.length} units across two papers of 250 marks each.{' '}
          {taught === units.length ? 'Every unit has a class.' : taught ? `${taught} of ${units.length} units have a class so far.` : 'Classes for this subject have not been written yet; the syllabus is shown in full so you can plan.'}
        </p>
        {subject.preface && <p className="mt-3 max-w-[720px] text-[13px] leading-relaxed text-muted">{subject.preface}</p>}
        {classSubjectId && (
          <Link href={subjectHref(classSubjectId)} className="btn-primary mt-5 h-10">Open {subject.name} classes <Icon name="arrow" size={14} /></Link>
        )}
      </header>

      {subject.papers.map(paper => (
        <section key={paper.n} aria-labelledby={`paper-${paper.n}`} className="card overflow-hidden">
          <header className="border-b border-line bg-canvas/60 px-5 py-4 md:px-6">
            <h2 id={`paper-${paper.n}`} className="text-[18px] font-semibold text-ink">Paper {paper.n === 1 ? 'I' : 'II'}</h2>
            {paper.preface && <p className="mt-2 max-w-[760px] text-[12.5px] leading-relaxed text-muted">{paper.preface}</p>}
          </header>
          <ol className="divide-y divide-line">
            {paper.units.map((unit, i) => {
              const lessonIds = [...new Set((coverage.get(unit.id) ?? []).flatMap(t => t.lessonIds))];
              const showGroup = unit.group && unit.group !== paper.units[i - 1]?.group;
              return (
                <li key={unit.id}>
                  {showGroup && <div className="bg-canvas/40 px-5 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-[.12em] text-subtle md:px-6">{unit.group}</div>}
                  <div className="grid grid-cols-[minmax(0,1fr)] gap-3 px-5 py-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-6 md:px-6">
                    <div className="flex gap-3">
                      <span className="mt-0.5 w-6 shrink-0 text-right text-[12px] font-semibold tabular-nums text-subtle">{i + 1}.</span>
                      <p className="min-w-0 text-[13px] leading-relaxed text-ink">{unit.heading && <strong className="font-semibold">{unit.heading}. </strong>}{unit.text}</p>
                    </div>
                    <div className="min-w-0 pl-9 md:pl-0">
                      {lessonIds.length ? (
                        <ul className="space-y-1">
                          {lessonIds.map(lid => (
                            <li key={lid}>
                              <Link href={lessonHref(lid)} className="group flex items-center gap-2.5 rounded-lg px-1.5 py-1 transition hover:bg-canvas">
                                <LessonStatusMark lessonId={lid} />
                                <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-ink group-hover:text-brand">{getLesson(lid)!.title}</span>
                                <Icon name="chevron" size={13} className="shrink-0 text-subtle" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-canvas px-2.5 py-1.5 text-[12px] font-semibold text-subtle ring-1 ring-line"><Icon name="clock" size={13} /> Not yet taught</span>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}

      <DemoNote className="border-t border-line pt-5">
        Syllabus text as printed in the UPSC “Scheme and Subjects” document, including its original spellings; only line breaks have been joined. Confirm against the current notification on upsc.gov.in. Lessons are draft teaching material prepared for this app.
      </DemoNote>
    </Container>
  );
}
