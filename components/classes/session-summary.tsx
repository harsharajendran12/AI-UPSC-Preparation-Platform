'use client';
import Link from 'next/link';
import { Icon } from '@/components/icons';
import { clock, formats, getLesson, getLessonContext, learnHref, lessonFormats, lessonHref, teachHref } from '@/lib/classes/meta';
import { lessonPercent, useClassesState } from '@/lib/classes/progress/hooks';
import { teachingStyles } from '@/lib/classes/teaching';
import { Breadcrumbs, Container } from './primitives';
import { TeacherAvatar } from './lesson-detail';

export function SessionSummaryView({ sessionId }: { sessionId: string }) {
  const { state, ready } = useClassesState();
  if (!ready) return <Container><div className="h-96 animate-pulse rounded-3xl bg-white/60" aria-busy="true" /></Container>;

  const session = state.sessions[sessionId];
  const lesson = session ? getLesson(session.lessonId) : undefined;
  if (!session || !lesson) {
    return (
      <Container>
        <div className="card mx-auto max-w-[560px] p-8 text-center">
          <h1 className="font-display text-[26px]">Session not found</h1>
          <p className="mt-2 text-[13.5px] text-muted">Sessions are saved in this browser only. It may have been cleared, or started on another device.</p>
          <Link href="/classes/teach" className="btn-primary mx-auto mt-6">Start a new session</Link>
        </div>
      </Container>
    );
  }

  const { subject, chapter } = getLessonContext(lesson);
  const sum = session.summary;
  const lp = state.lessons[lesson.id];
  const resumeFormat = lp?.lastFormat && lessonFormats(lesson).includes(lp.lastFormat) ? lp.lastFormat : lessonFormats(lesson)[0];
  const fp = lp?.formats[resumeFormat];
  const minutes = session.endedAt ? Math.max(1, Math.round((Date.parse(session.endedAt) - Date.parse(session.startedAt)) / 60000)) : null;
  const correct = session.checks.filter(c => c.correct).length;
  const date = new Date(session.startedAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });

  return (
    <Container className="space-y-6">
      <Breadcrumbs items={[{ label: 'AI Classes', href: '/classes' }, { label: subject.name, href: `/classes/${subject.id}` }, { label: lesson.title, href: lessonHref(lesson.id) }, { label: 'Session summary' }]} />

      <header className="relative animate-fade-up overflow-hidden rounded-3xl bg-night p-6 text-white shadow-lift md:p-9">
        <div className="hero-grid absolute inset-0" />
        <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-jade/30 blur-3xl" />
        <div className="relative grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <TeacherAvatar size={40} />
              <div className="text-[12px] text-white/55">Session with Acharya · {date}</div>
              <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9.5px] font-bold tracking-[.12em] text-white/70 ring-1 ring-white/15">SIMULATED SUMMARY</span>
            </div>
            <div className="mt-6 text-[12px] font-semibold text-saffron-400">{subject.name} · Ch {chapter.number} {chapter.title}</div>
            <h1 className="mt-1 font-display text-[28px] font-medium leading-tight tracking-[-.02em] md:text-[38px]">{lesson.title}</h1>
          </div>
          <dl className="flex gap-6 text-center md:gap-8">
            {[
              { k: 'Minutes', v: minutes ?? '—' },
              { k: 'Ideas covered', v: `${session.conceptsCovered.length}/${lesson.ideas}` },
              { k: 'Checks correct', v: session.checks.length ? `${correct}/${session.checks.length}` : '—' },
            ].map(x => (
              <div key={x.k}><dd className="font-display text-[30px] leading-none tabular-nums">{x.v}</dd><dt className="mt-1.5 text-[11px] text-white/50">{x.k}</dt></div>
            ))}
          </dl>
        </div>
      </header>

      {!sum && <p className="rounded-xl bg-saffron-50 px-4 py-3 text-[13px] text-saffron-600">This session was not ended, so no summary was prepared.</p>}

      {sum && (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <section className="card p-5 md:p-6" aria-labelledby="s-concepts">
              <div className="eyebrow">Topics covered</div>
              <div className="mt-2 flex flex-wrap gap-2">{sum.topicsCovered.map(t => <span key={t} className="chip bg-brand-50 text-brand">{t}</span>)}</div>
              <h2 id="s-concepts" className="mt-6 text-[15px] font-semibold">Important concepts</h2>
              {sum.concepts.length ? (
                <ul className="mt-3 space-y-2.5">
                  {sum.concepts.map(c => <li key={c} className="flex gap-3 text-[14px]"><Icon name="check" size={17} className="mt-px shrink-0 text-jade" />{c}</li>)}
                </ul>
              ) : <p className="mt-2 text-[13px] text-muted">No ideas were explained in this session.</p>}
            </section>

            <section className="card p-5 md:p-6" aria-labelledby="s-checks">
              <h2 id="s-checks" className="text-[15px] font-semibold">Understanding checks</h2>
              {sum.checks.length ? (
                <ul className="mt-3 divide-y divide-line">
                  {sum.checks.map(c => (
                    <li key={c.prompt} className="flex gap-3 py-2.5 text-[13.5px]">
                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${c.correct ? 'bg-jade text-white' : 'bg-rose text-white'}`}><Icon name={c.correct ? 'tick' : 'close'} size={11} strokeWidth={3} /></span>
                      <span className="text-ink/85">{c.prompt}</span>
                    </li>
                  ))}
                </ul>
              ) : <p className="mt-2 text-[13px] text-muted">You didn’t answer any questions in this session.</p>}
            </section>

            <section className="card p-5 md:p-6" aria-labelledby="s-questions">
              <h2 id="s-questions" className="text-[15px] font-semibold">Questions you asked</h2>
              {sum.questionsAsked.length ? (
                <ul className="mt-3 space-y-2">{sum.questionsAsked.map((q, i) => <li key={`${q}-${i}`} className="font-display text-[15px] italic text-ink/85">“{q}”</li>)}</ul>
              ) : <p className="mt-2 text-[13px] text-muted">No typed questions this time.</p>}
            </section>
          </div>

          <aside className="space-y-4">
            <section className="rounded-2xl border border-brand-200 bg-brand-50/60 p-5 md:p-6" aria-labelledby="s-next">
              <h2 id="s-next" className="text-[15px] font-semibold">Suggested next steps</h2>
              <ol className="mt-3 space-y-3">
                {sum.nextSteps.map((n, i) => <li key={n} className="flex gap-3 text-[13.5px] leading-snug"><span className="font-display text-[16px] text-brand">{i + 1}</span>{n}</li>)}
              </ol>
            </section>

            <section className="card p-5" aria-labelledby="s-return">
              <h2 id="s-return" className="text-[14px] font-semibold">Back to the prepared lesson</h2>
              <p className="mt-1 text-[12.5px] text-muted">
                {fp && !fp.completed ? <>Your place is saved: {formats[resumeFormat].label.toLowerCase()} at {clock(fp.position)} ({lessonPercent(lp)}% of the lesson).</> : lp?.completedAt ? 'You have completed this lesson. Review it any time.' : 'You haven’t started the prepared lesson yet.'}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href={learnHref(lesson.id, resumeFormat)} className="btn-primary h-10"><Icon name="play" size={14} className="fill-current" /> {fp && !fp.completed ? 'Resume lesson' : 'Open lesson'}</Link>
                <Link href={teachHref(lesson.id)} className="btn-ghost h-10"><Icon name="spark" size={14} /> New session</Link>
              </div>
            </section>
            <p className="text-[11.5px] leading-relaxed text-muted">
              Style used: {teachingStyles.find(s => s.id === session.style)?.label}. This summary was assembled by the simulated teacher from your session activity; a connected AI teacher will write richer summaries in the same structure.
            </p>
          </aside>
        </div>
      )}
    </Container>
  );
}
