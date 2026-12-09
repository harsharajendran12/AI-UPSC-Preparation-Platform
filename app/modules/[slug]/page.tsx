import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Icon } from '@/components/icons';
import { ModuleActions } from '@/components/module-actions';
import { DemoBadge, ProgressRing, stagger } from '@/components/ui';
import { accentStyles, getModule, moduleHref, modules } from '@/lib/modules';

export function generateStaticParams() {
  return modules.filter(module => !module.href).map(module => ({ slug: module.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const module = getModule(slug);
  return { title: module ? `${module.title} · Sutra` : 'Sutra' };
}

export default async function ModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const module = getModule(slug);
  if (!module) notFound();
  if (module.href) redirect(module.href);

  const a = accentStyles[module.accent];
  const related = modules.filter(m => m.group === module.group && m.slug !== module.slug);

  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 md:px-8 md:py-8">
      <Link href="/" className="group inline-flex animate-fade-in items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-brand">
        <Icon name="back" size={15} className="transition-transform group-hover:-translate-x-1" /> Dashboard
      </Link>

      {/* Hero */}
      <section className={`relative animate-fade-up overflow-hidden rounded-3xl bg-gradient-to-br ${a.gradient} p-6 text-white shadow-lift md:p-10`}>
        <div className="hero-grid absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 animate-float rounded-full bg-white/20 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-[640px]">
            <div className="flex items-center gap-2">
              <span className="text-[11.5px] font-semibold uppercase tracking-[.18em] text-white/75">{module.eyebrow}</span>
              <DemoBadge dark />
            </div>
            <h1 className="mt-3 font-display text-[36px] font-medium leading-[1.05] tracking-[-.02em] md:text-[50px]">{module.title}</h1>
            <p className="mt-3 text-[15px] leading-relaxed text-white/80">{module.description}</p>
            <a href="#recommended" className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-[13.5px] font-semibold text-ink shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">
              {module.action} <Icon name="arrow" size={15} />
            </a>
          </div>
          <span className="hidden h-24 w-24 shrink-0 animate-scale-in items-center justify-center rounded-3xl bg-white/15 ring-1 ring-white/25 backdrop-blur md:flex" style={stagger(0, 0, 200)}>
            <Icon name={module.icon} size={44} strokeWidth={1.4} />
          </span>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-3 md:gap-4" aria-label={`${module.title} statistics`}>
        {module.stats.map((s, i) => (
          <div key={s.label} className="card card-hover animate-fade-up p-4 md:p-5" style={stagger(i, 80, 150)}>
            <div className="text-[12px] font-medium text-muted">{s.label}</div>
            <div className="mt-1.5 text-[24px] font-bold tracking-[-.03em] text-ink md:text-[30px]">{s.value}</div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <ModuleActions items={module.items} soft={a.soft} text={a.text} bar={a.bar} />

        <aside className="space-y-6">
          <section className="card animate-fade-up p-5 md:p-6" style={stagger(0, 0, 360)}>
            <div className="eyebrow">Your momentum</div>
            <div className="mt-4 flex items-center gap-5">
              <ProgressRing value={module.progress || 68} size={92} stroke={8} className={a.text} delay={500}>
                <span className="text-[20px] font-bold tracking-tight">{module.progress || 68}%</span>
              </ProgressRing>
              <div>
                <div className="text-[15px] font-semibold">{module.progress ? 'Module progress' : 'Weekly goal'}</div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted">You’re on track. A couple of short sessions this week will keep the rhythm going.</p>
              </div>
            </div>
          </section>

          {related.length > 0 && (
            <section className="card animate-fade-up overflow-hidden" style={stagger(0, 0, 440)}>
              <div className="border-b border-line px-5 py-4"><div className="eyebrow">Also in {module.group}</div></div>
              <ul className="p-2">
                {related.map(r => {
                  const ra = accentStyles[r.accent];
                  return (
                    <li key={r.slug}>
                      <Link href={moduleHref(r)} className="group flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-canvas">
                        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${ra.soft} ${ra.text}`}><Icon name={r.icon} size={18} /></span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[14px] font-semibold text-ink">{r.title}</span>
                          <span className="block truncate text-[12px] text-muted">{r.description}</span>
                        </span>
                        <Icon name="arrow" size={15} className="text-subtle transition-all group-hover:translate-x-1 group-hover:text-brand" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
