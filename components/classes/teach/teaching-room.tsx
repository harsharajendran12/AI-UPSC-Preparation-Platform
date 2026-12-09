'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/icons';
import { getLessonContext, lessonHref, sessionHref } from '@/lib/classes/meta';
import { lessonPercent, relativeTime, useClassesState } from '@/lib/classes/progress/hooks';
import { discardSession, endSession, saveSession, setPreferredStyle, startSession } from '@/lib/classes/progress/store';
import { prepareTeaching, teachingActions, teachingService, teachingStyles } from '@/lib/classes/teaching';
import type { StudentTurn, TeacherTurn, TeachingAction, TeachingRequest, TeachingSessionRecord, TeachingStyle } from '@/lib/classes/teaching';
import type { LessonWithContent } from '@/lib/classes/types';
import { TeacherAvatar } from '../lesson-detail';
import { Breadcrumbs } from '../primitives';
import { BoardBlocks } from './blocks';
import { VoicePanel } from './voice-panel';

export const TEACHER_NAME = 'Acharya';

const nowIso = () => new Date().toISOString();
const sid = () => `u-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export function TeachingRoom({ lesson }: { lesson: LessonWithContent }) {
  const lessonId = lesson.id;
  // The simulated teacher answers from this lesson's prepared content.
  prepareTeaching(lesson);
  const { state, ready } = useClassesState();
  const [session, setSession] = useState<TeachingSessionRecord | null>(null);
  const [startConcept, setStartConcept] = useState<number | null>(null);

  // A link such as …/teach#concept-3 starts the session at that idea.
  useEffect(() => {
    const m = window.location.hash.match(/^#concept-(\d+)$/);
    if (m) setStartConcept(Math.max(0, Math.min(lesson.content!.segments.length - 1, Number(m[1]) - 1)));
  }, [lesson]);

  if (!ready) return <div className="h-[calc(100dvh-4rem)] animate-pulse bg-white/40" aria-busy="true" />;

  if (!session) {
    const unfinished = Object.values(state.sessions).filter(s => s.lessonId === lessonId && !s.endedAt && s.turns.length > 1).sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt))[0];
    return (
      <Lobby lesson={lesson} preferred={state.preferredStyle} startConcept={startConcept} unfinished={unfinished}
        percent={lessonPercent(state.lessons[lessonId])}
        onStart={style => { setPreferredStyle(style); setSession(startSession(lessonId, style)); }}
        onResume={record => setSession(record)}
        onDiscard={id => discardSession(id)} />
    );
  }
  return <Room lesson={lesson} initial={session} startConcept={startConcept} />;
}

// ——— Lobby ——————————————————————————————————————————————————————————————
function Lobby({ lesson, preferred, startConcept, unfinished, percent, onStart, onResume, onDiscard }: {
  lesson: LessonWithContent; preferred: TeachingStyle; startConcept: number | null; unfinished?: TeachingSessionRecord; percent: number;
  onStart: (s: TeachingStyle) => void; onResume: (r: TeachingSessionRecord) => void; onDiscard: (id: string) => void;
}) {
  const { subject, chapter, topic } = getLessonContext(lesson);
  const [style, setStyle] = useState<TeachingStyle>(preferred);
  const segs = lesson.content!.segments;

  return (
    <div className="mx-auto w-full max-w-[1100px] px-4 py-6 md:px-8 md:py-10">
      <Breadcrumbs items={[{ label: 'AI Classes', href: '/classes' }, { label: subject.name, href: `/classes/${subject.id}` }, { label: lesson.title, href: lessonHref(lesson.id) }, { label: 'Live teaching' }]} />
      <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        <section className="relative animate-fade-up overflow-hidden rounded-3xl bg-night p-6 text-white shadow-lift md:p-9">
          <div className="hero-grid absolute inset-0" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-4">
              <TeacherAvatar size={56} />
              <div>
                <div className="font-display text-[22px] leading-none">{TEACHER_NAME}</div>
                <div className="mt-1.5 flex items-center gap-2 text-[12px] text-white/55">AI teacher <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9.5px] font-bold tracking-[.12em] text-white/70 ring-1 ring-white/15">SIMULATED</span></div>
              </div>
            </div>
            <div className="mt-8 text-[12px] font-semibold text-saffron-400">{subject.name} · Ch {chapter.number} {chapter.title} · {topic.title}</div>
            <h1 className="mt-2 font-display text-[30px] font-medium leading-[1.1] tracking-[-.02em] md:text-[40px]">{lesson.title}</h1>
            <div className="mt-6 text-[11px] font-semibold uppercase tracking-[.14em] text-white/45">Session plan</div>
            <ol className="mt-3 space-y-2">
              {segs.map((s, i) => (
                <li key={s.id} className={`flex items-center gap-3 text-[14px] ${startConcept === i ? 'text-white' : 'text-white/70'}`}>
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${startConcept === i ? 'bg-saffron text-white' : 'bg-white/10 text-white/70'}`}>{i + 1}</span>
                  {s.title}
                  {startConcept === i && <span className="text-[11px] font-semibold text-saffron-400">· starting here</span>}
                </li>
              ))}
            </ol>
            {percent > 0 && (
              <p className="mt-6 flex items-center gap-2 text-[12.5px] text-white/55"><Icon name="check" size={15} className="text-jade" /> You are {percent}% through the prepared lesson. That progress is kept while you learn live.</p>
            )}
          </div>
        </section>

        <div className="space-y-4">
          {unfinished && (
            <section className="animate-fade-up rounded-2xl border border-brand-200 bg-brand-50/60 p-5">
              <div className="text-[13px] font-semibold text-ink">You have an unfinished session</div>
              <p className="mt-1 text-[12.5px] text-muted">Started {relativeTime(unfinished.startedAt)} · {unfinished.conceptsCovered.length} of {segs.length} ideas covered</p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => onResume(unfinished)} className="btn-primary h-9 text-[12.5px]">Resume session</button>
                <button onClick={() => onDiscard(unfinished.id)} className="btn-ghost h-9 text-[12.5px]">Discard</button>
              </div>
            </section>
          )}
          <section className="card animate-fade-up p-5" aria-labelledby="style-title">
            <h2 id="style-title" className="text-[14px] font-semibold">How should {TEACHER_NAME} teach?</h2>
            <p className="mt-0.5 text-[12px] text-muted">You can change this at any time during the session.</p>
            <StylePicker value={style} onChange={setStyle} />
          </section>
          <button onClick={() => onStart(style)} className="btn-primary h-12 w-full justify-center text-[14px]">
            <Icon name="spark" size={16} /> Begin teaching session
          </button>
          <p className="text-center text-[11.5px] leading-relaxed text-muted">Responses in this preview are simulated from the prepared lesson material. No AI service is connected.</p>
        </div>
      </div>
    </div>
  );
}

function StylePicker({ value, onChange, compact = false }: { value: TeachingStyle; onChange: (s: TeachingStyle) => void; compact?: boolean }) {
  return (
    <div role="radiogroup" aria-label="Teaching style" className="mt-3 grid gap-1.5">
      {teachingStyles.map(s => {
        const on = s.id === value;
        return (
          <button key={s.id} role="radio" aria-checked={on} onClick={() => onChange(s.id)}
            className={`flex items-center gap-3 rounded-xl border px-3 py-2 text-left transition ${on ? 'border-brand-200 bg-brand-50' : 'border-line bg-white hover:border-brand-200'}`}>
            <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${on ? 'border-brand' : 'border-[#d6d3cb]'}`}>{on && <span className="h-1.5 w-1.5 rounded-full bg-brand" />}</span>
            <span className="min-w-0">
              <span className={`block text-[13px] font-semibold ${on ? 'text-brand' : 'text-ink'}`}>{s.label}</span>
              {!compact && <span className="block text-[11.5px] text-muted">{s.hint}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ——— Room ———————————————————————————————————————————————————————————————
function Room({ lesson, initial, startConcept }: { lesson: LessonWithContent; initial: TeachingSessionRecord; startConcept: number | null }) {
  const router = useRouter();
  const content = lesson.content!;
  const segs = content.segments;
  const { subject, topic } = getLessonContext(lesson);

  const [session, setSession] = useState(initial);
  const sessionRef = useRef(initial);
  const [style, setStyle] = useState<TeachingStyle>(initial.style);
  const [concept, setConcept] = useState(() => {
    const last = [...initial.turns].reverse().find((t): t is TeacherTurn => t.role === 'teacher');
    return last?.conceptIndex ?? 0;
  });
  const [pending, setPendingState] = useState(false);
  const pendingRef = useRef(false);
  const setPending = (v: boolean) => { pendingRef.current = v; setPendingState(v); };
  const [ending, setEnding] = useState(false);
  const [styleNote, setStyleNote] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [text, setText] = useState('');
  const [micInfo, setMicInfo] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const opened = useRef(false);

  const commit = (next: TeachingSessionRecord) => { sessionRef.current = next; setSession(next); saveSession(next); };

  const askedQuestionIds = () => sessionRef.current.turns.flatMap(t => (t.role === 'teacher' ? t.blocks.flatMap(b => (b.type === 'check' ? [b.question.id] : [])) : []));

  const coversConcept = (turn: TeacherTurn) =>
    ['explain', 'simpler', 'example'].includes(turn.action) || (turn.action === 'answer' && turn.blocks[0]?.type === 'heading' && turn.blocks[0].text === segs[turn.conceptIndex]?.title);

  async function ask(intent: TeachingRequest['intent'], studentText: string, kind: StudentTurn['kind'], conceptOverride?: number, styleOverride?: TeachingStyle) {
    if (pendingRef.current || ending) return;
    setError(null);
    const target = conceptOverride ?? concept;
    const student: StudentTurn = { id: sid(), role: 'student', text: studentText, kind, at: nowIso() };
    commit({ ...sessionRef.current, turns: [...sessionRef.current.turns, student] });
    setPending(true);
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    try {
      const turn = await teachingService.respond({ lessonId: lesson.id, style: styleOverride ?? style, conceptIndex: target, intent, askedQuestionIds: askedQuestionIds() }, { signal: ctrl.signal });
      const s = sessionRef.current;
      const covered = coversConcept(turn) && !s.conceptsCovered.includes(turn.conceptIndex) ? [...s.conceptsCovered, turn.conceptIndex] : s.conceptsCovered;
      setConcept(turn.conceptIndex);
      commit({ ...s, turns: [...s.turns, turn], conceptsCovered: covered, style: styleOverride ?? style });
      requestAnimationFrame(() => document.getElementById(turn.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setError('The teacher could not respond. Please try again.');
    } finally {
      setPending(false);
    }
  }

  // Open the session (first visit only) and optionally jump to a concept.
  useEffect(() => {
    if (opened.current || initial.turns.length > 0) return;
    opened.current = true;
    (async () => {
      setPending(true);
      const turn = await teachingService.open(lesson.id, initial.style);
      commit({ ...sessionRef.current, turns: [turn] });
      setPending(false);
      if (startConcept !== null) {
        setConcept(startConcept);
        void askRef.current?.({ type: 'action', action: 'explain' }, `Explain: ${segs[startConcept].title}`, 'action', startConcept);
      }
    })();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- runs once per session

  // Abort an in-flight response if the student leaves the room.
  useEffect(() => () => abortRef.current?.abort(), []);
  const askRef = useRef(ask);
  askRef.current = ask;

  const runAction = (action: TeachingAction) => {
    const label = teachingActions.find(a => a.id === action)!.label;
    void ask({ type: 'action', action }, label, 'action');
  };
  const goTo = (i: number) => { setConcept(i); void ask({ type: 'action', action: 'explain' }, `Explain: ${segs[i].title}`, 'action', i); };

  const onSuggestion = (s: string) => {
    if (s.startsWith('Move on to: ') || s.startsWith('Start with: ')) {
      const title = s.replace(/^(Move on to|Start with): /, '');
      const i = segs.findIndex(x => x.title === title);
      if (i >= 0) return goTo(i);
    }
    if (s === 'Summarise the whole topic') return runAction('summarise');
    void ask({ type: 'question', text: s }, s, 'question');
  };

  const changeStyle = (s: TeachingStyle) => { setStyle(s); setPreferredStyle(s); setStyleNote(true); };

  const onCheck = (questionId: string, prompt: string, choice: number, correct: boolean) => {
    const s = sessionRef.current;
    if (s.checks.some(c => c.questionId === questionId)) return;
    commit({ ...s, checks: [...s.checks, { questionId, prompt, choice, correct }] });
  };
  const answers = Object.fromEntries(session.checks.map(c => [c.questionId, c.choice]));

  async function finish() {
    if (ending) return;
    abortRef.current?.abort();
    setEnding(true);
    const closed = { ...sessionRef.current, endedAt: nowIso(), style };
    const summary = await teachingService.summarise(closed);
    endSession({ ...closed, summary });
    router.push(sessionHref(closed.id));
  }

  const lastTeacher = [...session.turns].reverse().find((t): t is TeacherTurn => t.role === 'teacher');
  const elapsed = useElapsed(session.startedAt);

  const side = (
    <>
      <LessonPlan segs={segs.map(s => s.title)} current={concept} covered={session.conceptsCovered} onGo={i => { setSheet(false); goTo(i); }} disabled={pending} />
      <section aria-labelledby="room-style" className="rounded-2xl border border-line bg-white p-4">
        <h3 id="room-style" className="text-[12px] font-semibold uppercase tracking-[.12em] text-subtle">Teaching style</h3>
        <StylePicker value={style} onChange={changeStyle} compact />
      </section>
      <VoicePanel />
    </>
  );

  return (
    <div className="flex h-[calc(100dvh-4rem)] flex-col bg-canvas">
      {/* Session bar */}
      <header className="flex items-center gap-3 border-b border-line bg-white px-3 py-2.5 md:px-6">
        <Link href={lessonHref(lesson.id)} aria-label="Back to lesson" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted transition hover:bg-canvas hover:text-ink"><Icon name="back" size={17} /></Link>
        <TeacherAvatar size={36} speaking={pending} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[13.5px] font-semibold text-ink">{TEACHER_NAME}</span>
            <span className="rounded bg-saffron-50 px-1.5 py-0.5 text-[9.5px] font-bold tracking-[.1em] text-saffron-600 ring-1 ring-saffron-100">SIMULATED</span>
            <span className="hidden text-[12px] text-subtle sm:inline" aria-live="polite">{pending ? 'Preparing…' : 'Teaching'}</span>
          </div>
          <div className="truncate text-[12px] text-muted">{subject.name} · {topic.title} · <span className="tabular-nums">{elapsed}</span></div>
        </div>
        <button onClick={() => setSheet(true)} className="btn-ghost h-9 px-3 text-[12px] lg:hidden"><Icon name="list" size={15} /><span className="hidden sm:inline">Plan</span></button>
        <button onClick={finish} disabled={ending} className="inline-flex h-9 items-center gap-2 rounded-xl bg-ink px-3.5 text-[12.5px] font-semibold text-white transition hover:bg-night-2 disabled:opacity-60">
          {ending ? 'Summarising…' : <><span className="hidden sm:inline">End session</span><span className="sm:hidden">End</span></>}
        </button>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-[300px] shrink-0 space-y-4 overflow-y-auto border-r border-line p-4 lg:block xl:w-[320px]">{side}</aside>

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Teaching board */}
          <div ref={boardRef} className="min-h-0 flex-1 overflow-y-auto bg-white" aria-live="polite" aria-busy={pending}>
            <div className="mx-auto max-w-[780px] px-4 py-6 md:px-10 md:py-10">
              <ol className="relative space-y-8 border-l border-line pl-6 md:pl-8">
                {session.turns.map(t => (
                  <li key={t.id} id={t.id} className="relative scroll-mt-4">
                    {t.role === 'teacher' ? (
                      <>
                        <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-saffron ring-1 ring-saffron-100 md:-left-[39px]" />
                        <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px]">
                          <span className="font-semibold text-ink">{t.label}</span>
                          {t.action !== 'open' && t.action !== 'fallback' && t.action !== 'compare' && t.action !== 'summarise' && <span className="text-subtle">· Idea {t.conceptIndex + 1} of {segs.length}</span>}
                          <span className="text-subtle">· Simulated response</span>
                        </div>
                        <BoardBlocks blocks={t.blocks} answers={answers} onCheck={onCheck} />
                      </>
                    ) : (
                      <>
                        <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#d6d3cb] md:-left-[37px]" />
                        <div className="text-[11px] font-semibold uppercase tracking-[.12em] text-subtle">{t.kind === 'question' ? 'You asked' : 'You chose'}</div>
                        <p className={`mt-1 text-[15px] ${t.kind === 'question' ? 'font-display italic text-ink' : 'font-semibold text-muted'}`}>{t.kind === 'question' ? `“${t.text}”` : t.text}</p>
                      </>
                    )}
                  </li>
                ))}
                {pending && (
                  <li className="relative" aria-label="The teacher is preparing a response">
                    <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 animate-pulse rounded-full bg-saffron md:-left-[39px]" />
                    <div className="text-[11.5px] font-semibold text-muted">{TEACHER_NAME} is preparing…</div>
                    <div className="mt-3 space-y-2.5">
                      {[92, 78, 64].map(w => <div key={w} className="h-3 animate-pulse rounded-full bg-[#efede7]" style={{ width: `${w}%` }} />)}
                    </div>
                  </li>
                )}
              </ol>
              {error && <p role="alert" className="mt-6 rounded-xl bg-rose-50 px-4 py-3 text-[13px] text-rose">{error}</p>}
            </div>
          </div>

          {/* Composer */}
          <div className="border-t border-line bg-white/95 px-3 pb-[max(.75rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur md:px-6">
            <div className="mx-auto max-w-[780px] space-y-2.5">
              <div className="flex items-center gap-2">
                <button onClick={() => goTo(Math.max(0, concept - 1))} disabled={pending || concept === 0} aria-label="Previous idea" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted ring-1 ring-line transition hover:text-ink disabled:opacity-30"><Icon name="back" size={14} /></button>
                <div className="min-w-0 flex-1 truncate text-[12px] text-muted"><span className="font-semibold text-ink">Idea {concept + 1} of {segs.length}</span> · {segs[concept].title}</div>
                <button onClick={() => goTo(Math.min(segs.length - 1, concept + 1))} disabled={pending || concept === segs.length - 1}
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-brand-50 px-3 text-[12px] font-semibold text-brand transition hover:bg-brand-100 disabled:opacity-40">
                  Next idea <Icon name="arrow" size={13} />
                </button>
              </div>

              {styleNote && (
                <div className="flex animate-fade-in flex-wrap items-center justify-between gap-2 rounded-xl bg-brand-50 px-3 py-2 text-[12px]">
                  <span className="text-ink">Now teaching in <b>{teachingStyles.find(s => s.id === style)!.label}</b> style.</span>
                  <span className="flex gap-3">
                    <button onClick={() => { setStyleNote(false); void ask({ type: 'action', action: 'explain' }, `Explain again: ${segs[concept].title}`, 'action', concept, style); }} className="font-semibold text-brand hover:underline">Explain this idea again</button>
                    <button onClick={() => setStyleNote(false)} aria-label="Dismiss" className="text-muted hover:text-ink"><Icon name="close" size={13} /></button>
                  </span>
                </div>
              )}

              {lastTeacher && !pending && lastTeacher.suggestions.length > 0 && (
                <div className="scrollbar-none -mx-1 flex gap-1.5 overflow-x-auto px-1" aria-label="Suggested questions">
                  {lastTeacher.suggestions.map(s => (
                    <button key={s} onClick={() => onSuggestion(s)} className="shrink-0 rounded-full border border-brand-100 bg-white px-3 py-1.5 text-[12px] font-medium text-brand transition hover:bg-brand-50">{s}</button>
                  ))}
                </div>
              )}

              <div className="scrollbar-none -mx-1 flex gap-1.5 overflow-x-auto px-1" role="toolbar" aria-label="Teaching actions">
                {teachingActions.map(a => (
                  <button key={a.id} onClick={() => runAction(a.id)} disabled={pending}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-canvas px-2.5 py-1.5 text-[12px] font-semibold text-ink/80 ring-1 ring-line transition hover:bg-white hover:text-brand hover:ring-brand-200 disabled:opacity-50">
                    <Icon name={a.icon} size={13} /> {a.label}
                  </button>
                ))}
              </div>

              <form onSubmit={e => { e.preventDefault(); const q = text.trim(); if (!q) return; setText(''); void ask({ type: 'question', text: q }, q, 'question'); }}
                className="relative flex items-center gap-2 rounded-2xl border border-line bg-white p-1.5 pl-4 shadow-card focus-within:border-brand-200">
                <label htmlFor="ask" className="sr-only">Ask a question</label>
                <input id="ask" value={text} onChange={e => setText(e.target.value)} placeholder={`Ask about ${topic.title.toLowerCase()}…`} autoComplete="off"
                  className="h-9 min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-subtle" />
                <div className="relative">
                  <button type="button" onClick={() => setMicInfo(m => !m)} aria-label="Voice input (not available)" aria-expanded={micInfo}
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-subtle transition hover:bg-canvas hover:text-muted"><Icon name="micOff" size={17} /></button>
                  {micInfo && (
                    <div role="status" className="absolute bottom-12 right-0 z-10 w-60 animate-scale-in rounded-xl border border-line bg-white p-3 text-[12px] leading-relaxed text-muted shadow-2xl">
                      <b className="text-ink">Voice isn’t connected yet.</b> Speaking to the teacher will be possible once voice services are added. Your microphone is not used.
                    </div>
                  )}
                </div>
                <button type="submit" disabled={!text.trim() || pending} aria-label="Ask" className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white transition hover:bg-brand-600 disabled:opacity-40"><Icon name="send" size={15} /></button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile plan / settings sheet */}
      {sheet && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Session plan and settings">
          <button aria-label="Close" onClick={() => setSheet(false)} className="absolute inset-0 animate-fade-in bg-night/50 backdrop-blur-sm" />
          <div className="absolute inset-x-0 bottom-0 max-h-[85dvh] animate-fade-up space-y-4 overflow-y-auto rounded-t-3xl bg-canvas p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between">
              <div className="text-[15px] font-semibold">Session</div>
              <button onClick={() => setSheet(false)} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-white"><Icon name="close" size={17} /></button>
            </div>
            {side}
          </div>
        </div>
      )}
    </div>
  );
}

function LessonPlan({ segs, current, covered, onGo, disabled }: { segs: string[]; current: number; covered: number[]; onGo: (i: number) => void; disabled: boolean }) {
  return (
    <nav aria-labelledby="plan-title" className="rounded-2xl border border-line bg-white p-4">
      <div className="flex items-center justify-between">
        <h3 id="plan-title" className="text-[12px] font-semibold uppercase tracking-[.12em] text-subtle">Lesson plan</h3>
        <span className="text-[11.5px] font-semibold tabular-nums text-muted">{covered.length}/{segs.length} covered</span>
      </div>
      <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-[#efede7]"><div className="h-full rounded-full bg-jade transition-[width] duration-500" style={{ width: `${(covered.length / segs.length) * 100}%` }} /></div>
      <ol className="mt-3 space-y-1">
        {segs.map((title, i) => {
          const done = covered.includes(i);
          const on = i === current;
          return (
            <li key={title}>
              <button onClick={() => onGo(i)} disabled={disabled} aria-current={on ? 'step' : undefined}
                className={`flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2 text-left transition disabled:cursor-wait ${on ? 'bg-brand-50' : 'hover:bg-canvas'}`}>
                <span className={`mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${done ? 'bg-jade text-white' : on ? 'bg-brand text-white' : 'bg-canvas text-muted ring-1 ring-line'}`}>
                  {done ? <Icon name="tick" size={11} strokeWidth={3} /> : i + 1}
                </span>
                <span className={`text-[13px] leading-snug ${on ? 'font-semibold text-ink' : 'text-ink/80'}`}>{title}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function useElapsed(startedAt: string) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((now - Date.parse(startedAt)) / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

