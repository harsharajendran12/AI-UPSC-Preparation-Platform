import Link from 'next/link';
import type { Metadata } from 'next';
import { Icon } from '@/components/icons';
import { Breadcrumbs, Container, DemoNote, SubjectGlyph } from '@/components/classes/primitives';
import { LessonStatusMark } from '@/components/classes/progress-bits';
import { chapterHref, getLesson, getSubject, lessonHref, lessons } from '@/lib/classes/catalog';
import { coverage } from '@/lib/classes/syllabus';
import { officialPapers, SYLLABUS_SOURCE_NOTE } from '@/lib/classes/official-syllabus';
import { optionalSubjects } from '@/lib/classes/optional-syllabus';

export const metadata: Metadata = { title: 'Official syllabus coverage · AI Classes · Sutra' };

export default function OfficialSyllabusPage() {
  const items = officialPapers.flatMap(p => p.items);
  const covered = items.filter(i => coverage.has(i.id)).length;
  const optionalRows = optionalSubjects.map(s => {
    const units = s.papers.flatMap(p => p.units);
    return { s, units: units.length, taught: units.filter(u => coverage.has(u.id)).length };
  });
  const optionalUnits = optionalRows.reduce((n, r) => n + r.units, 0);
  const optionalTaught = optionalRows.reduce((n, r) => n + r.taught, 0);

  return (
    <Container className="space-y-8">
      <Breadcrumbs items={[{ label: 'AI Classes', href: '/classes' }, { label: 'Official syllabus' }]} />

      <header className="animate-fade-up">
        <div className="eyebrow">UPSC Civil Services Examination</div>
        <h1 className="mt-2 font-display text-[32px] font-medium leading-tight tracking-[-.02em] md:text-[44px]">The official syllabus, <em className="text-brand">covered.</em></h1>
        <p className="mt-3 max-w-[640px] text-[14.5px] leading-relaxed text-muted">
          Every item of the compulsory papers — Prelims, the Main examination’s qualifying, Essay and General Studies papers, and the Personality Test — with the classes that teach it.
          {' '}{covered} of {items.length} items are taught here; current events are handled in Current Affairs.
          {' '}Optional subjects: {optionalTaught} of {optionalUnits} units taught so far. {lessons.length} lessons in all.
        </p>
        <nav aria-label="Papers" className="scrollbar-none -mx-1 mt-5 flex gap-1.5 overflow-x-auto px-1">
          {officialPapers.map(p => (
            <a key={p.id} href={`#${p.id}`} className="h-8 shrink-0 rounded-full bg-white px-3.5 text-[12px] font-semibold leading-8 text-muted ring-1 ring-line transition hover:text-ink">{p.short}</a>
          ))}
          <a href="#optional" className="h-8 shrink-0 rounded-full bg-white px-3.5 text-[12px] font-semibold leading-8 text-muted ring-1 ring-line transition hover:text-ink">Optional subjects</a>
          <Link href="/classes/exam" className="h-8 shrink-0 rounded-full bg-ink px-3.5 text-[12px] font-semibold leading-8 text-white">Exam scheme</Link>
        </nav>
      </header>

      <div className="space-y-6">
        {officialPapers.map(paper => (
          <section key={paper.id} id={paper.id} aria-labelledby={`${paper.id}-title`} className="card scroll-mt-24 overflow-hidden">
            <header className="border-b border-line bg-canvas/60 px-5 py-4 md:px-6">
              <div className="text-[11px] font-semibold uppercase tracking-[.14em] text-subtle">{paper.stage === 'Interview' ? 'After the written examination' : `${paper.stage} examination`}</div>
              <h2 id={`${paper.id}-title`} className="mt-1 text-[18px] font-semibold text-ink">{paper.name}</h2>
              {paper.subtitle && <p className="mt-0.5 text-[13px] text-muted">{paper.subtitle}</p>}
              {paper.note && <p className="mt-2 max-w-[720px] text-[12.5px] leading-relaxed text-muted">{paper.note}</p>}
            </header>
            <ol className="divide-y divide-line">
              {paper.items.map((item, i) => {
                const topics = coverage.get(item.id) ?? [];
                const lessonIds = [...new Set(topics.flatMap(t => t.lessonIds))];
                const subjectIds = [...new Set(topics.map(t => t.subjectId))];
                return (
                  <li key={item.id} className="grid grid-cols-[minmax(0,1fr)] gap-3 px-5 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-6 md:px-6">
                    <div className="flex gap-3">
                      <span className="mt-0.5 w-6 shrink-0 text-right text-[12px] font-semibold tabular-nums text-subtle">{i + 1}.</span>
                      <div className="min-w-0">
                        <p className="text-[13.5px] leading-relaxed text-ink">{item.text}</p>
                        {subjectIds.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {topics.filter((t, k) => topics.findIndex(x => x.chapterId === t.chapterId && x.subjectId === t.subjectId) === k).map(t => {
                              const s = getSubject(t.subjectId)!;
                              const c = s.chapters.find(ch => ch.id === t.chapterId)!;
                              return (
                                <Link key={`${t.subjectId}/${t.chapterId}`} href={chapterHref(s.id, c.id)} className="inline-flex items-center gap-1.5 rounded-md bg-canvas px-2 py-1 text-[11px] font-semibold text-muted ring-1 ring-line transition hover:text-ink">
                                  <SubjectGlyph subject={s} size="xs" /> {s.shortName} · {c.title}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="min-w-0 pl-9 md:pl-0">
                      {item.elsewhere ? (
                        <Link href={item.elsewhere.href} className="inline-flex items-center gap-2 rounded-xl bg-saffron-50 px-3 py-2 text-[12.5px] font-semibold text-saffron-600 ring-1 ring-saffron-100 transition hover:ring-saffron-400">
                          <Icon name="news" size={15} /> Covered in {item.elsewhere.label} <Icon name="arrow" size={13} />
                        </Link>
                      ) : (
                        <ul className="space-y-1">
                          {lessonIds.map(id => {
                            const l = getLesson(id)!;
                            return (
                              <li key={id}>
                                <Link href={lessonHref(id)} className="group flex items-center gap-2.5 rounded-lg px-1.5 py-1 transition hover:bg-canvas">
                                  <LessonStatusMark lessonId={id} />
                                  <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-ink group-hover:text-brand">{l.title}</span>
                                  <Icon name="chevron" size={13} className="shrink-0 text-subtle" />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>

      <section id="optional" aria-labelledby="optional-title" className="card scroll-mt-24 overflow-hidden">
        <header className="border-b border-line bg-canvas/60 px-5 py-4 md:px-6">
          <div className="text-[11px] font-semibold uppercase tracking-[.14em] text-subtle">Main examination · Papers VI and VII</div>
          <h2 id="optional-title" className="mt-1 text-[18px] font-semibold text-ink">Optional subjects</h2>
          <p className="mt-2 max-w-[720px] text-[12.5px] leading-relaxed text-muted">Candidates choose one optional subject, with two papers of 250 marks each. The full official syllabus of every subject is listed; classes are being added subject by subject, and units without a class yet are marked as not yet taught.</p>
        </header>
        <ul className="grid grid-cols-[minmax(0,1fr)] divide-y divide-line sm:grid-cols-2 sm:divide-y-0">
          {optionalRows.map(({ s, units, taught }) => (
            <li key={s.id} className="sm:border-b sm:border-line sm:odd:border-r">
              <Link href={`/classes/syllabus/optional/${s.id}`} className="group flex items-center gap-3 px-5 py-3 transition hover:bg-canvas md:px-6">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-semibold text-ink group-hover:text-brand">{s.name}</span>
                  <span className="block text-[11.5px] text-muted">{units} units · {taught === units ? 'All taught' : taught ? `${taught} taught` : 'Not yet taught'}</span>
                </span>
                <span className={`h-1.5 w-16 overflow-hidden rounded-full bg-canvas ring-1 ring-line`} aria-hidden="true"><span className="block h-full bg-jade" style={{ width: `${Math.round((taught / units) * 100)}%` }} /></span>
                <Icon name="chevron" size={14} className="shrink-0 text-subtle" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <DemoNote className="border-t border-line pt-5">
        {SYLLABUS_SOURCE_NOTE} Lessons are draft teaching material prepared for this app; review them against standard sources before relying on them.
      </DemoNote>
    </Container>
  );
}
