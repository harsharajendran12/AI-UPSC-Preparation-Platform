import Link from 'next/link';
import type { Metadata } from 'next';
import { Icon } from '@/components/icons';
import { stagger } from '@/components/ui';
import { Container, DemoNote } from '@/components/classes/primitives';
import { ContinueLearning, FormatShelf, ProgressPanel, Recommended, SubjectExplorer } from '@/components/classes/home-sections';
import { availableLessons, subjects } from '@/lib/classes/catalog';
import { coverage } from '@/lib/classes/syllabus';
import { officialPapers, SYLLABUS_SOURCE_NOTE } from '@/lib/classes/official-syllabus';
import { allOptionalUnits as optionalUnits } from '@/lib/classes/optional-syllabus';

export const metadata: Metadata = { title: 'AI Classes · Sutra' };

export default function ClassesHome() {
  return (
    <Container className="space-y-8 md:space-y-10">
      {/* Introduction */}
      <header className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end">
        <div className="animate-fade-up">
          <div className="eyebrow">AI Classes</div>
          <h1 className="mt-2 font-display text-[36px] font-medium leading-[1.04] tracking-[-.025em] text-ink md:text-[52px]">
            Learn the UPSC syllabus, <em className="text-brand">your way.</em>
          </h1>
          <p className="mt-4 max-w-[540px] text-[15px] leading-relaxed text-muted">
            Follow structured classes organised by the syllabus, or learn interactively with an AI teacher who explains, gives examples and checks your understanding. Both share the same lessons and the same progress.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <a href="#subjects" className="group animate-fade-up rounded-2xl border border-line bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift" style={stagger(1, 90)}>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand"><Icon name="film" size={19} /></span>
            <h2 className="mt-4 text-[15px] font-semibold text-ink">Prepared classes</h2>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">Structured lessons you can pause, replay and revisit — as video, audio, stories and more.</p>
            <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand">Browse subjects <Icon name="arrow" size={14} className="transition-transform group-hover:translate-x-1" /></span>
          </a>
          <Link href="/classes/teach" className="group relative animate-fade-up overflow-hidden rounded-2xl bg-gradient-to-br from-night via-night-2 to-night-3 p-5 text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-glow" style={stagger(2, 90)}>
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand/40 blur-2xl" />
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-saffron-400 ring-1 ring-white/15"><Icon name="spark" size={19} /></span>
            <h2 className="relative mt-4 text-[15px] font-semibold">Live AI teaching</h2>
            <p className="relative mt-1 text-[12.5px] leading-relaxed text-white/60">An AI teacher takes you through a topic, answers questions and tests your understanding.</p>
            <span className="relative mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-saffron-400">Start a session <Icon name="arrow" size={14} className="transition-transform group-hover:translate-x-1" /></span>
          </Link>
        </div>
      </header>

      <div className="animate-fade-up" style={stagger(0, 0, 150)}>
        <ContinueLearning />
      </div>

      <SubjectExplorer />

      <SyllabusCoverage />

      <FormatShelf />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <ProgressPanel />
        <Recommended />
      </div>

      <DemoNote className="border-t border-line pt-5">
        {SYLLABUS_SOURCE_NOTE} {subjects.length} subjects and {availableLessons.length} lessons. Lessons are draft teaching material prepared for this app and should be reviewed against standard sources. Media playback and AI teaching are simulated.
      </DemoNote>
    </Container>
  );
}

function SyllabusCoverage() {
  const items = officialPapers.flatMap(p => p.items);
  const taught = items.filter(i => coverage.has(i.id)).length;
  const optionalTaught = optionalUnits.filter(u => coverage.has(u.id)).length;
  return (
    <section aria-labelledby="coverage-title" className="relative overflow-hidden rounded-3xl border border-line bg-white p-5 shadow-card md:p-7">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-50 blur-2xl" />
      <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div>
          <div className="eyebrow">Official UPSC syllabus</div>
          <h2 id="coverage-title" className="mt-1 font-display text-[24px] font-medium tracking-[-.01em] md:text-[28px]">Every compulsory paper has its classes</h2>
          <p className="mt-2 max-w-[560px] text-[13.5px] leading-relaxed text-muted">
            Lessons are mapped to the official syllabus — {taught} of {items.length} items of Prelims, the Main examination’s compulsory papers and the Personality Test are taught here, with current events covered in Current Affairs.
            {' '}Optional subjects: {optionalTaught} of {optionalUnits.length} units taught so far.
          </p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {officialPapers.map(p => (
              <li key={p.id} className="rounded-md bg-canvas px-2 py-1 text-[11px] font-semibold text-muted ring-1 ring-line">
                {p.short} <span className="text-subtle">· {p.items.length}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap gap-2 justify-self-start lg:flex-col">
          <Link href="/classes/syllabus" className="btn-primary">
            View syllabus coverage <Icon name="arrow" size={15} />
          </Link>
          <Link href="/classes/exam" className="btn-ghost">How the exam works</Link>
        </div>
      </div>
    </section>
  );
}
