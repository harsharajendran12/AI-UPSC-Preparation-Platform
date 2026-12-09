'use client';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/icons';
import { getLessonContext, relatedLessons, getLesson, chapterHref } from '@/lib/classes/meta';
import { useLessonProgress } from '@/lib/classes/progress/hooks';
import { recordQuizAnswer, resetQuiz } from '@/lib/classes/progress/store';
import type { LessonWithContent } from '@/lib/classes/types';
import Link from 'next/link';
import { QuestionCard } from './question-card';
import { LessonRow } from './syllabus';

const tabs = [
  { id: 'notes', label: 'Notes', icon: 'notes' },
  { id: 'summary', label: 'Summary', icon: 'list' },
  { id: 'points', label: 'Important points', icon: 'bookmark' },
  { id: 'related', label: 'Related', icon: 'layers' },
  { id: 'check', label: 'Understanding check', icon: 'target' },
] as const;
type TabId = (typeof tabs)[number]['id'];

export function LessonWorkspace({ lesson }: { lesson: LessonWithContent }) {
  const [tab, setTab] = useState<TabId>('notes');
  const ref = useRef<HTMLElement>(null);

  // Deep links such as …/learn/video#check open the matching tab.
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.slice(1) as TabId;
      if (tabs.some(t => t.id === h)) {
        setTab(h);
        requestAnimationFrame(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      }
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const select = (id: TabId) => {
    setTab(id);
    window.history.replaceState(null, '', `#${id}`);
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    select(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <section ref={ref} aria-label="Lesson workspace" className="card scroll-mt-24 overflow-hidden">
      <div role="tablist" aria-label="Lesson materials" className="scrollbar-none flex gap-1 overflow-x-auto border-b border-line px-2 pt-2 md:px-4">
        {tabs.map((t, i) => {
          const on = t.id === tab;
          return (
            <button key={t.id} id={`tab-${t.id}`} role="tab" aria-selected={on} aria-controls={`panel-${t.id}`} tabIndex={on ? 0 : -1}
              onClick={() => select(t.id)} onKeyDown={e => onTabKey(e, i)}
              className={`relative flex shrink-0 items-center gap-2 px-3 pb-3 pt-2 text-[13px] font-semibold transition-colors ${on ? 'text-brand' : 'text-muted hover:text-ink'}`}>
              <Icon name={t.icon} size={15} />{t.label}
              <span className={`absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-brand transition-transform duration-300 ${on ? 'scale-x-100' : 'scale-x-0'}`} />
            </button>
          );
        })}
      </div>
      <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab} className="animate-fade-in p-5 md:p-7">
        {tab === 'notes' && <Notes lesson={lesson} />}
        {tab === 'summary' && <Summary lesson={lesson} />}
        {tab === 'points' && <KeyPoints lesson={lesson} />}
        {tab === 'related' && <Related lesson={lesson} />}
        {tab === 'check' && <Check lesson={lesson} />}
      </div>
    </section>
  );
}

const H = ({ children }: { children: React.ReactNode }) => <h3 className="text-[12px] font-semibold uppercase tracking-[.12em] text-subtle">{children}</h3>;

function Notes({ lesson }: { lesson: LessonWithContent }) {
  const n = lesson.content!.notes;
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div className="space-y-6">
        <H>Important concepts</H>
        {n.concepts.map(c => (
          <div key={c.heading}>
            <h4 className="font-display text-[19px] leading-snug text-ink">{c.heading}</h4>
            <p className="mt-1.5 max-w-[64ch] text-[14px] leading-[1.7] text-ink/80">{c.body}</p>
          </div>
        ))}
      </div>
      <div className="space-y-6">
        <div>
          <H>Definitions</H>
          <dl className="mt-3 divide-y divide-line rounded-xl border border-line">
            {n.definitions.map(d => (
              <div key={d.term} className="px-4 py-3">
                <dt className="text-[13.5px] font-semibold text-ink">{d.term}</dt>
                <dd className="mt-0.5 text-[13px] leading-relaxed text-muted">{d.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-xl bg-brand-50/70 p-4">
          <H>Key takeaways</H>
          <ul className="mt-2.5 space-y-2">
            {n.takeaways.map(t => <li key={t} className="flex gap-2.5 text-[13.5px] leading-snug text-ink"><Icon name="tick" size={15} className="mt-0.5 shrink-0 text-brand" strokeWidth={2.4} />{t}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Summary({ lesson }: { lesson: LessonWithContent }) {
  const s = lesson.content!.summary;
  return (
    <div className="space-y-6">
      <p className="max-w-[68ch] font-display text-[19px] leading-[1.6] text-ink md:text-[21px]">{s.recap}</p>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <H>Main ideas</H>
          <ol className="mt-3 space-y-2.5">
            {s.mainIdeas.map((m, i) => <li key={m} className="flex gap-3 text-[14px] leading-snug"><span className="font-display text-[16px] text-brand">{i + 1}</span>{m}</li>)}
          </ol>
        </div>
        <div>
          <H>Facts to remember</H>
          <ul className="mt-3 space-y-2.5">
            {s.facts.map(f => <li key={f} className="flex gap-3 text-[14px] leading-snug"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />{f}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

function KeyPoints({ lesson }: { lesson: LessonWithContent }) {
  const k = lesson.content!.keyPoints;
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {k.dates.length > 0 && (
        <div>
          <H>Important dates</H>
          <ol className="relative mt-4 space-y-4 border-l border-line pl-5">
            {k.dates.map(d => (
              <li key={d.when + d.what} className="relative">
                <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-saffron ring-1 ring-saffron-100" />
                <div className="text-[12px] font-bold tabular-nums text-saffron-600">{d.when}</div>
                <div className="text-[13.5px] text-ink">{d.what}</div>
              </li>
            ))}
          </ol>
        </div>
      )}
      <div className="space-y-6">
        {k.provisions.length > 0 && (
          <div>
            <H>Constitutional and legal provisions</H>
            <ul className="mt-3 space-y-2">
              {k.provisions.map(p => (
                <li key={p.ref} className="flex gap-3 rounded-xl border border-line px-3.5 py-2.5 text-[13px]">
                  <span className="shrink-0 font-semibold text-brand">{p.ref}</span><span className="text-ink/80">{p.what}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <H>Key terminology</H>
          <dl className="mt-3 space-y-2.5">
            {k.terms.map(t => <div key={t.term} className="text-[13.5px]"><dt className="inline font-semibold text-ink">{t.term}: </dt><dd className="inline text-muted">{t.meaning}</dd></div>)}
          </dl>
        </div>
        {k.examples.length > 0 && (
          <div>
            <H>Relevant examples</H>
            <div className="mt-3 flex flex-wrap gap-2">{k.examples.map(e => <span key={e} className="rounded-lg bg-canvas px-2.5 py-1.5 text-[12.5px] text-ink ring-1 ring-line">{e}</span>)}</div>
          </div>
        )}
      </div>
    </div>
  );
}

function Related({ lesson }: { lesson: LessonWithContent }) {
  const { subject, chapter, topic } = getLessonContext(lesson);
  const siblings = topic.lessonIds.filter(id => id !== lesson.id).map(id => getLesson(id)!);
  const related = relatedLessons(lesson);
  const otherChapters = subject.chapters.filter(c => c.id !== chapter.id).slice(0, 4);
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div>
        <H>Related topics and suggested lessons</H>
        <ul className="-mx-3 mt-2">{[...siblings, ...related].map(l => <li key={l.id}><LessonRow lesson={l} compact /></li>)}</ul>
      </div>
      <div>
        <H>Related chapters in {subject.name}</H>
        <ul className="mt-3 space-y-1.5">
          {otherChapters.map(c => (
            <li key={c.id}>
              <Link href={chapterHref(subject.id, c.id)} className="group flex items-center justify-between rounded-xl border border-line px-3.5 py-2.5 text-[13px] transition hover:border-brand-200">
                <span><span className="mr-2 text-[11px] font-bold tabular-nums text-subtle">{String(c.number).padStart(2, '0')}</span><span className="font-semibold text-ink group-hover:text-brand">{c.title}</span></span>
                <Icon name="chevron" size={14} className="text-subtle" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Check({ lesson }: { lesson: LessonWithContent }) {
  const quiz = lesson.content!.quiz;
  const { progress, ready } = useLessonProgress(lesson.id);
  const answers = progress?.quiz?.answers ?? {};
  const answered = Object.keys(answers).length;
  const correct = progress?.quiz?.correct ?? 0;
  if (!ready) return <div className="h-40" aria-hidden="true" />;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-muted">{quiz.length} questions on this lesson. Your answers are saved with your progress.</p>
        {answered > 0 && (
          <div className="flex items-center gap-3">
            <span className="text-[13px] font-semibold tabular-nums text-ink">{correct} of {answered} correct{answered < quiz.length ? ` · ${quiz.length - answered} left` : ''}</span>
            <button onClick={() => resetQuiz(lesson.id)} className="btn-ghost h-8 px-3 text-[12px]"><Icon name="refresh" size={13} /> Try again</button>
          </div>
        )}
      </div>
      {quiz.map((q, i) => (
        <QuestionCard key={`${q.id}-${answers[q.id] === undefined ? 'open' : 'done'}`} question={q} number={i + 1} chosen={answers[q.id]}
          onAnswer={(choice, ok) => recordQuizAnswer(lesson.id, q.id, choice, ok, quiz.length)} />
      ))}
    </div>
  );
}
