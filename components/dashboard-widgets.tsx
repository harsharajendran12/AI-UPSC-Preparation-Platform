'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Icon } from './icons';
import { DemoBadge, ProgressRing, SectionHeader, stagger } from './ui';
import { quotes, student, todaysPlan } from '@/lib/demo-data';

// Demo target date for the countdown; would come from the student's profile.
const PRELIMS_TARGET = new Date('2027-05-23T09:30:00+05:30');

export function Hero() {
  // Time-dependent text is computed after mount to avoid hydration mismatches.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { setNow(new Date()); }, []);

  const hour = now?.getHours() ?? 9;
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const dateLabel = now?.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const daysLeft = now ? Math.max(0, Math.ceil((PRELIMS_TARGET.getTime() - now.getTime()) / 86_400_000)) : null;
  const quote = quotes[(now?.getDate() ?? 0) % quotes.length];

  return (
    <section className="relative animate-fade-up overflow-hidden rounded-3xl bg-night text-white shadow-lift">
      <div className="hero-grid absolute inset-0" />
      <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 animate-float rounded-full bg-brand/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-36 left-1/3 h-72 w-72 animate-float rounded-full bg-saffron/25 blur-3xl [animation-delay:-4s]" />

      <div className="relative grid grid-cols-[minmax(0,1fr)] gap-8 p-6 md:p-9 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] xl:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-white/60">
            <Icon name="sun" size={15} className="text-saffron-400" />
            <span className="min-h-[1em]">{dateLabel ?? ' '}</span>
            <DemoBadge dark />
          </div>
          <h1 className="mt-4 font-display text-[34px] font-medium leading-[1.08] tracking-[-.02em] md:text-[46px]">
            {greeting}, <span className="text-shimmer italic">{student.firstName}.</span>
          </h1>
          <p className="mt-3 max-w-[520px] text-[14.5px] leading-relaxed text-white/65">
            You’re 68% through today’s goal. One lesson and a short practice set will get you there.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/modules/ai-classes" className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-[13.5px] font-semibold text-night shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">
              <Icon name="play" size={15} className="fill-current" /> Continue lesson
            </Link>
            <Link href="/modules/prelims" className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 text-[13.5px] font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10">
              Daily practice <Icon name="arrow" size={15} />
            </Link>
          </div>
          <p className="mt-7 flex items-center gap-2 text-[12.5px] italic text-white/45"><span className="text-saffron-400 not-italic">✦</span> “{quote}”</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-[repeat(2,minmax(0,1fr))] xl:grid-cols-[minmax(0,1fr)]">
          <div className="animate-fade-up rounded-2xl border border-white/10 bg-white/[.06] p-5 backdrop-blur-md" style={stagger(1, 120, 150)}>
            <div className="text-[11px] font-semibold uppercase tracking-[.16em] text-white/45">Pick up where you left off</div>
            <div className="mt-3 flex items-center gap-4">
              <ProgressRing value={58} size={64} stroke={5} className="text-saffron-400" track="text-white/10" delay={300}>
                <span className="text-[13px] font-bold">58%</span>
              </ProgressRing>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-saffron-400">INDIAN POLITY · CH 04</div>
                <div className="mt-0.5 font-display text-[19px] leading-tight">The Union Executive</div>
                <div className="mt-1 text-[12px] text-white/50">Lesson 3 of 6 · 18 min left</div>
              </div>
            </div>
          </div>
          <div className="flex animate-fade-up items-center justify-between rounded-2xl border border-white/10 bg-gradient-to-r from-saffron/20 to-transparent p-5" style={stagger(2, 120, 150)}>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[.16em] text-white/45">Prelims 2027 · target</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-[36px] font-medium leading-none tabular-nums">{daysLeft ?? '—'}</span>
                <span className="text-[13px] text-white/60">days to go</span>
              </div>
            </div>
            <Icon name="trophy" size={34} className="text-saffron-400/80" strokeWidth={1.4} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function TodayPlan() {
  const [done, setDone] = useState<number[]>([0]);
  const toggle = (i: number) => setDone(d => (d.includes(i) ? d.filter(n => n !== i) : [...d, i]));
  const pct = Math.round((done.length / todaysPlan.length) * 100);

  return (
    <section className="card animate-fade-up overflow-hidden" style={stagger(0, 0, 300)}>
      <SectionHeader
        eyebrow="A steady rhythm" title="Today’s study plan" href="/modules/study-planner" linkLabel="Planner"
        aside={<span className="ml-auto mr-3 hidden text-[12px] font-semibold text-muted sm:block"><span className="text-ink">{done.length}</span>/{todaysPlan.length} done</span>}
      />
      <div className="h-1 bg-[#efede7]"><div className="h-full bg-gradient-to-r from-brand to-[#8b5cf6] transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} /></div>
      <ul className="divide-y divide-line/70 px-3 py-2 md:px-4">
        {todaysPlan.map((row, i) => {
          const isDone = done.includes(i);
          return (
            <li key={row.time}>
              <button onClick={() => toggle(i)} aria-pressed={isDone} className="group flex w-full items-center gap-4 rounded-xl px-2 py-3.5 text-left transition-colors hover:bg-canvas">
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${isDone ? 'border-jade bg-jade text-white' : 'border-[#d6d3cb] text-transparent group-hover:border-brand'}`}>
                  <Icon name="tick" size={13} strokeWidth={3} className={isDone ? 'animate-pop' : ''} />
                </span>
                <span className="w-11 text-[12px] font-semibold tabular-nums text-subtle">{row.time}</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand max-sm:hidden"><Icon name={row.icon} size={16} /></span>
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-[14px] font-semibold transition-colors ${isDone ? 'text-subtle line-through decoration-2' : 'text-ink'}`}>{row.title}</span>
                  <span className="mt-0.5 block text-[12px] text-muted">{row.meta}</span>
                </span>
                <span className="hidden rounded-full bg-canvas px-2.5 py-1 text-[11px] font-semibold text-muted sm:block">{row.duration}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function TutorCard() {
  const [prompt, setPrompt] = useState('');
  const [sent, setSent] = useState<string | null>(null);
  const suggestions = ['Explain federalism', 'Basic structure doctrine', 'Revise Polity with me'];

  return (
    <section className="relative animate-fade-up overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-brand to-[#7c3aed] p-6 text-white shadow-glow" style={stagger(0, 0, 250)}>
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 animate-float rounded-full bg-white/15 blur-2xl" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="chip bg-white/15 text-white ring-1 ring-white/20"><Icon name="spark" size={13} /> AI Tutor</span>
          <DemoBadge dark />
        </div>
        <h2 className="mt-4 font-display text-[24px] font-medium leading-tight">Have a question?<br />Let’s work it out together.</h2>
        {sent ? (
          <div className="mt-5 animate-scale-in rounded-xl bg-white/10 p-4 text-[13px] leading-relaxed ring-1 ring-white/20">
            <p className="font-semibold">“{sent}”</p>
            <p className="mt-1 text-white/70">The AI tutor isn’t connected in this preview yet. Your question will be answered here once it is.</p>
            <button onClick={() => { setSent(null); setPrompt(''); }} className="mt-3 text-[12px] font-semibold underline-offset-2 hover:underline">Ask something else</button>
          </div>
        ) : (
          <form onSubmit={e => { e.preventDefault(); if (prompt.trim()) setSent(prompt.trim()); }} className="mt-5 flex items-center gap-2 rounded-xl bg-white p-1.5 pl-4 shadow-lg">
            <input value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Ask about any topic or concept…" className="min-w-0 flex-1 bg-transparent text-[13.5px] text-ink outline-none placeholder:text-subtle" />
            <button aria-label="Ask the tutor" disabled={!prompt.trim()} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand text-white transition hover:bg-brand-600 disabled:opacity-40">
              <Icon name="send" size={15} />
            </button>
          </form>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          {suggestions.map(s => (
            <button key={s} onClick={() => { setPrompt(s); setSent(null); }} className="rounded-full bg-white/10 px-3 py-1.5 text-[11.5px] font-medium ring-1 ring-white/15 transition hover:bg-white/20">
              {s}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
