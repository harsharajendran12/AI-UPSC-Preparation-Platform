import Link from 'next/link';
import type { Metadata } from 'next';
import { Icon } from '@/components/icons';
import { Breadcrumbs, Container, DemoNote } from '@/components/classes/primitives';
import { generalRules, mainsNotes, mainsPapers, personalityTest, prelimsNotes, prelimsPapers, SCHEME_SOURCE_NOTE, totals, type SchemePaper } from '@/lib/classes/exam-scheme';
import { optionalSubjects } from '@/lib/classes/optional-syllabus';

export const metadata: Metadata = { title: 'Exam scheme · AI Classes · Sutra' };

const syllabusHref = (anchor?: string) => (anchor === 'optional' ? '/classes/syllabus#optional' : anchor ? `/classes/syllabus#${anchor}` : undefined);

function PaperTable({ papers, caption }: { papers: SchemePaper[]; caption: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-left text-[13px]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-line text-[11px] uppercase tracking-[.12em] text-subtle">
            <th scope="col" className="px-5 py-2.5 font-semibold md:px-6">Paper</th>
            <th scope="col" className="px-3 py-2.5 text-right font-semibold">Marks</th>
            <th scope="col" className="px-3 py-2.5 font-semibold">Duration</th>
            <th scope="col" className="px-5 py-2.5 font-semibold md:px-6">Counted for merit</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {papers.map(p => {
            const href = syllabusHref(p.syllabusAnchor);
            return (
              <tr key={p.name} className="align-top">
                <th scope="row" className="px-5 py-3 font-normal md:px-6">
                  {href ? <Link href={href} className="font-semibold text-ink hover:text-brand">{p.name}</Link> : <span className="font-semibold text-ink">{p.name}</span>}
                  {p.detail && <span className="mt-0.5 block text-[12px] text-muted">{p.detail}</span>}
                  {p.note && <span className="mt-0.5 block text-[12px] text-muted">{p.note}</span>}
                </th>
                <td className="px-3 py-3 text-right font-semibold tabular-nums text-ink">{p.marks}</td>
                <td className="px-3 py-3 text-muted">{p.duration}</td>
                <td className="px-5 py-3 md:px-6">
                  {p.counted
                    ? <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-jade"><Icon name="check" size={13} /> Yes</span>
                    : <span className="text-[12px] font-semibold text-saffron-600">Qualifying only</span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Notes({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 px-5 pb-5 pt-1 md:px-6">
      {items.map(n => (
        <li key={n} className="flex gap-2.5 text-[13px] leading-relaxed text-muted"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-line" aria-hidden="true" />{n}</li>
      ))}
    </ul>
  );
}

export default function ExamSchemePage() {
  const subjects = optionalSubjects.filter(s => s.kind === 'subject');
  const literature = optionalSubjects.filter(s => s.kind === 'literature');
  return (
    <Container className="space-y-8">
      <Breadcrumbs items={[{ label: 'AI Classes', href: '/classes' }, { label: 'Exam scheme' }]} />

      <header className="animate-fade-up">
        <div className="eyebrow">UPSC Civil Services Examination</div>
        <h1 className="mt-2 font-display text-[32px] font-medium leading-tight tracking-[-.02em] md:text-[44px]">How the examination works</h1>
        <p className="mt-3 max-w-[640px] text-[14.5px] leading-relaxed text-muted">
          Three stages: the Preliminary examination screens candidates, the Main examination ({totals.written} marks written) and the Personality Test ({totals.personality} marks) decide the final rank out of {totals.grand}.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href="/classes/syllabus" className="btn-primary h-10">Full syllabus and coverage <Icon name="arrow" size={14} /></Link>
        </div>
      </header>

      <ol className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-3" aria-label="Stages">
        {[
          { n: '1', t: 'Preliminary', d: 'Two objective papers of 200 marks. Screening only.' },
          { n: '2', t: 'Main', d: `Nine papers: two qualifying, seven counted — ${totals.written} marks.` },
          { n: '3', t: 'Personality Test', d: `Interview of ${personalityTest.marks} marks.` },
        ].map(s => (
          <li key={s.n} className="card flex items-start gap-3 p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[13px] font-bold text-brand">{s.n}</span>
            <span><span className="block text-[14px] font-semibold text-ink">{s.t}</span><span className="mt-0.5 block text-[12.5px] text-muted">{s.d}</span></span>
          </li>
        ))}
      </ol>

      <section aria-labelledby="prelims-title" className="card overflow-hidden">
        <header className="border-b border-line bg-canvas/60 px-5 py-4 md:px-6">
          <div className="eyebrow">Stage 1</div>
          <h2 id="prelims-title" className="mt-1 text-[18px] font-semibold">Preliminary examination</h2>
        </header>
        <PaperTable papers={prelimsPapers} caption="Preliminary examination papers" />
        <Notes items={prelimsNotes} />
      </section>

      <section aria-labelledby="mains-title" className="card overflow-hidden">
        <header className="border-b border-line bg-canvas/60 px-5 py-4 md:px-6">
          <div className="eyebrow">Stage 2</div>
          <h2 id="mains-title" className="mt-1 text-[18px] font-semibold">Main examination</h2>
          <p className="mt-1 text-[13px] text-muted">Written total counted for merit: {totals.written} marks.</p>
        </header>
        <PaperTable papers={mainsPapers} caption="Main examination papers" />
        <Notes items={mainsNotes} />
      </section>

      <section aria-labelledby="pt-title" className="card p-5 md:p-6">
        <div className="eyebrow">Stage 3</div>
        <h2 id="pt-title" className="mt-1 text-[18px] font-semibold">Interview / Personality Test — {personalityTest.marks} marks</h2>
        <p className="mt-2 max-w-[760px] text-[13.5px] leading-relaxed text-muted">{personalityTest.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/classes/personality-test" className="btn-ghost h-9 text-[12.5px]"><Icon name="user" size={14} /> Personality Test classes</Link>
          <Link href="/classes/syllabus#personality-test" className="btn-ghost h-9 text-[12.5px]">What the notification says</Link>
        </div>
        <p className="mt-4 text-[13px] font-semibold text-ink">Grand total: {totals.written} + {totals.personality} = {totals.grand} marks</p>
      </section>

      <section id="optionals" aria-labelledby="opt-title" className="card scroll-mt-24 p-5 md:p-6">
        <div className="eyebrow">Papers VI and VII</div>
        <h2 id="opt-title" className="mt-1 text-[18px] font-semibold">Optional subjects — choose one</h2>
        <p className="mt-1 text-[13px] text-muted">{subjects.length} subjects, plus the literature of any one of {literature.length} languages.</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {[...subjects, ...literature].map(s => (
            <li key={s.id}>
              <Link href={`/classes/syllabus/optional/${s.id}`} className="inline-block rounded-md bg-canvas px-2 py-1 text-[11.5px] font-semibold text-muted ring-1 ring-line transition hover:text-ink">{s.name}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="rules-title" className="card overflow-hidden">
        <header className="border-b border-line bg-canvas/60 px-5 py-4 md:px-6">
          <h2 id="rules-title" className="text-[18px] font-semibold">General instructions</h2>
        </header>
        <div className="pt-3"><Notes items={generalRules} /></div>
      </section>

      <DemoNote className="border-t border-line pt-5">{SCHEME_SOURCE_NOTE}</DemoNote>
    </Container>
  );
}
