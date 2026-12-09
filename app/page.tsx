import Link from 'next/link';
import { Icon } from '@/components/icons';
import { AnimatedNumber } from '@/components/animated-number';
import { Hero, TodayPlan, TutorCard } from '@/components/dashboard-widgets';
import { ProgressBar, ProgressRing, SectionHeader, stagger } from '@/components/ui';
import { affairs, kpis, subjects, weeklyHours } from '@/lib/demo-data';
import { accentStyles, moduleHref, modules } from '@/lib/modules';

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-6 px-4 py-6 md:px-8 md:py-8">
      <Hero />

      {/* KPIs */}
      <section aria-label="Preparation overview" className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-3 md:gap-4 xl:grid-cols-[repeat(4,minmax(0,1fr))]">
        {kpis.map((k, i) => (
          <div key={k.label} className="card card-hover animate-fade-up p-4 md:p-5" style={stagger(i, 80, 200)}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[12px] font-medium text-muted">{k.label}</div>
                <div className="mt-2 text-[26px] font-bold leading-none tracking-[-.03em] text-ink md:text-[30px]">
                  <AnimatedNumber value={k.value} decimals={'decimals' in k ? k.decimals : 0} suffix={k.suffix} delay={200 + i * 80} />
                </div>
              </div>
              {k.ring !== null ? (
                <ProgressRing value={k.ring} size={44} stroke={4} delay={300 + i * 80} className="text-brand">
                  <Icon name={k.icon} size={15} className="text-brand" />
                </ProgressRing>
              ) : (
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-saffron-50 text-saffron"><Icon name={k.icon} size={20} /></span>
              )}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px]">
              <span className="inline-flex items-center gap-1 font-semibold text-jade"><Icon name="trend" size={13} />{k.trend}</span>
              <span className="text-subtle">· {k.note}</span>
            </div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <TodayPlan />

          {/* Weekly activity */}
          <section className="card animate-fade-up" style={stagger(0, 0, 380)}>
            <SectionHeader eyebrow="This week" title="Study activity" aside={<div className="text-right"><div className="text-[20px] font-bold tracking-tight">18.7h</div><div className="text-[11px] text-muted">of 24h goal</div></div>} />
            <div className="px-5 pb-5 pt-6 md:px-6">
              <div className="relative flex h-44 items-end gap-3 md:gap-5">
                {[0, 1, 2, 3].map(l => <div key={l} className="pointer-events-none absolute inset-x-0 border-t border-dashed border-line" style={{ bottom: `${(l + 1) * 20}%` }} />)}
                {weeklyHours.map((d, i) => {
                  const best = d.hours === Math.max(...weeklyHours.map(w => w.hours));
                  return (
                    <div key={d.day} className="group relative flex h-full flex-1 flex-col items-center justify-end">
                      <span className="pointer-events-none absolute z-10 -translate-y-2 rounded-md bg-night px-2 py-1 text-[11px] font-semibold text-white opacity-0 transition-all group-hover:-translate-y-3 group-hover:opacity-100" style={{ bottom: `${(d.hours / 5) * 100}%` }}>
                        {d.hours}h
                      </span>
                      <div
                        className={`w-full max-w-[44px] origin-bottom animate-grow-y rounded-t-lg transition-all group-hover:brightness-110 ${best ? 'bg-gradient-to-t from-saffron-600 to-saffron-400' : 'bg-gradient-to-t from-brand to-brand-400'}`}
                        style={{ height: `${(d.hours / 5) * 100}%`, animationDelay: `${450 + i * 70}ms` }}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 flex gap-3 md:gap-5">
                {weeklyHours.map(d => <div key={d.day} className="flex-1 text-center text-[11.5px] font-semibold text-subtle">{d.day}</div>)}
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <TutorCard />

          {/* Subject mastery */}
          <section className="card animate-fade-up" style={stagger(0, 0, 340)}>
            <SectionHeader eyebrow="Syllabus" title="Subject progress" href="/modules/study-planner" linkLabel="Details" />
            <ul className="space-y-4 p-5 md:px-6">
              {subjects.map((s, i) => (
                <li key={s.name}>
                  <div className="mb-1.5 flex items-center justify-between text-[13px]">
                    <span className="font-semibold text-ink">{s.name}</span>
                    <span className="font-semibold tabular-nums text-muted">{s.progress}%</span>
                  </div>
                  <ProgressBar value={s.progress} delay={450 + i * 90} className="bg-gradient-to-r from-brand to-[#8b5cf6]" />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[repeat(2,minmax(0,1fr))]">
        {/* Current affairs */}
        <section className="card animate-fade-up" style={stagger(0, 0, 420)}>
          <SectionHeader eyebrow="The bigger picture" title="In the news, in context" href="/modules/current-affairs" linkLabel="All stories" />
          <ul className="divide-y divide-line/70 px-3 py-2">
            {affairs.map(a => (
              <li key={a.title}>
                <Link href="/modules/current-affairs" className="group flex items-center gap-4 rounded-xl px-3 py-3.5 transition-colors hover:bg-canvas">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="chip bg-sky-50 py-0.5 text-sky-700">{a.tag}</span>
                      <span className="font-semibold text-subtle">{a.paper} · {a.read} read</span>
                    </div>
                    <h3 className="mt-1.5 text-[14px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand">{a.title}</h3>
                  </div>
                  <Icon name="arrow" size={16} className="shrink-0 text-subtle transition-all group-hover:translate-x-1 group-hover:text-brand" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Quick practice */}
        <section className="card animate-fade-up" style={stagger(0, 0, 480)}>
          <SectionHeader eyebrow="A little goes a long way" title="Quick practice" />
          <div className="grid grid-cols-2 gap-3 p-5 md:px-6">
            {[
              { name: 'Daily MCQs', slug: 'prelims', icon: 'target', meta: '15 questions' },
              { name: 'Write an answer', slug: 'mains', icon: 'pen', meta: 'GS Paper II' },
              { name: 'Flashcards', slug: 'revision', icon: 'repeat', meta: '12 cards due' },
              { name: 'Plan my week', slug: 'study-planner', icon: 'calendar', meta: '21h planned' },
            ].map(x => {
              const a = accentStyles[modules.find(m => m.slug === x.slug)!.accent];
              return (
                <Link key={x.name} href={moduleHref(modules.find(m => m.slug === x.slug)!)} className="group rounded-xl border border-line p-4 transition duration-300 hover:-translate-y-0.5 hover:border-transparent hover:shadow-lift">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${a.soft} ${a.text} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}><Icon name={x.icon} size={19} /></span>
                  <span className="mt-3 block text-[14px] font-semibold text-ink">{x.name}</span>
                  <span className="mt-0.5 block text-[12px] text-muted">{x.meta}</span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      {/* All modules */}
      <section className="animate-fade-up" style={stagger(0, 0, 520)}>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <div className="eyebrow">Your learning space</div>
            <h2 className="mt-1 font-display text-[26px] font-medium tracking-[-.01em]">Everything you need, in one place</h2>
          </div>
          <span className="hidden text-[12.5px] text-muted sm:block">9 connected tools</span>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-[repeat(2,minmax(0,1fr))] xl:grid-cols-[repeat(3,minmax(0,1fr))]">
          {modules.map((m, i) => {
            const a = accentStyles[m.accent];
            return (
              <Link key={m.slug} href={moduleHref(m)} className="card card-hover group relative animate-fade-up overflow-hidden p-5" style={stagger(i, 50, 560)}>
                <div className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r ${a.gradient} transition-transform duration-500 group-hover:scale-x-100`} />
                <div className="flex items-start justify-between">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${a.soft} ${a.text} transition-transform duration-300 group-hover:scale-110`}><Icon name={m.icon} size={20} /></span>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[.14em] text-subtle">{m.group}</span>
                </div>
                <h3 className="mt-4 text-[15.5px] font-semibold text-ink">{m.title}</h3>
                <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-muted">{m.description}</p>
                <div className="mt-4 flex items-center gap-3">
                  {m.progress > 0 ? (
                    <><ProgressBar value={m.progress} className={a.bar} height="h-1" delay={700 + i * 50} /><span className="text-[11px] font-semibold tabular-nums text-muted">{m.progress}%</span></>
                  ) : (
                    <span className={`inline-flex items-center gap-1 text-[12px] font-semibold ${a.text}`}>Open <Icon name="arrow" size={13} className="transition-transform group-hover:translate-x-1" /></span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
