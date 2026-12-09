'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from './icons';
import { CommandPalette } from './command-palette';
import { ProgressRing } from './ui';
import { moduleGroups, moduleHref, modules } from '@/lib/modules';
import { notifications, student } from '@/lib/demo-data';

const isActive = (pathname: string, href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);
  const [palette, setPalette] = useState(false);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => { setDrawer(false); }, [pathname]);

  // ⌘K / Ctrl+K opens the command palette from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(p => !p); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const currentModule = modules.find(m => pathname === moduleHref(m) || pathname.startsWith(`${moduleHref(m)}/`));
  const current = pathname === '/' ? 'Dashboard' : pathname === '/settings' ? 'Settings' : currentModule?.title ?? 'Sutra';
  const currentGroup = currentModule?.group;
  // Lesson players and live teaching are immersive: they keep their own controls at the bottom on mobile.
  const immersive = /^\/classes\/lesson\/[^/]+\/(learn|teach)/.test(pathname);

  return (
    <div className="min-h-screen">
      {/* Mobile backdrop */}
      <button
        aria-label="Close navigation" tabIndex={drawer ? 0 : -1} onClick={() => setDrawer(false)}
        className={`fixed inset-0 z-40 bg-night/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${drawer ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />

      <Sidebar pathname={pathname} open={drawer} onClose={() => setDrawer(false)} />

      <div className="lg:pl-[264px]">
        <header className="sticky top-0 z-30 border-b border-line/80 bg-canvas/80 backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between gap-3 px-4 md:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button className="rounded-xl p-2 text-ink transition hover:bg-white lg:hidden" onClick={() => setDrawer(true)} aria-label="Open navigation">
                <Icon name="menu" />
              </button>
              <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-[13px]">
                <span className="hidden text-subtle sm:inline">{currentGroup ?? 'Workspace'}</span>
                <Icon name="chevron" size={14} className="hidden text-subtle sm:inline" />
                <span key={current} className="animate-fade-in truncate font-semibold text-ink">{current}</span>
              </nav>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setPalette(true)} aria-label="Search (Command K)"
                className="group flex h-10 items-center gap-2 rounded-xl border border-line bg-white px-3 text-[13px] text-muted shadow-card transition hover:border-brand-200 md:w-[280px]"
              >
                <Icon name="search" size={16} className="transition-colors group-hover:text-brand" />
                <span className="hidden flex-1 text-left md:inline">Search anything…</span>
                <kbd className="hidden rounded-md border border-line bg-canvas px-1.5 py-0.5 text-[10px] font-semibold text-subtle md:inline">⌘K</kbd>
              </button>
              <Notifications />
              <Link href="/settings" aria-label="Profile and settings" className="ml-1 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-[#8b5cf6] text-[12px] font-bold text-white shadow-glow transition hover:scale-105">
                {student.initials}
              </Link>
            </div>
          </div>
        </header>

        <main className={immersive ? 'pb-0' : 'pb-24 lg:pb-0'}>{children}</main>
      </div>

      {!immersive && <MobileTabs pathname={pathname} />}
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </div>
  );
}

function Sidebar({ pathname, open, onClose }: { pathname: string; open: boolean; onClose: () => void }) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col overflow-hidden bg-night text-white transition-transform duration-300 ease-out lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
      aria-label="Main navigation"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-brand/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-64 w-64 rounded-full bg-saffron/15 blur-3xl" />

      <div className="relative flex h-16 items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-saffron-400 to-saffron-600 shadow-[0_6px_20px_-6px_rgba(238,138,26,.7)]">
            <span className="font-display text-[20px] font-semibold leading-none text-white">स</span>
          </span>
          <span>
            <span className="block font-display text-[19px] font-semibold leading-none tracking-[-.02em]">Sutra</span>
            <span className="mt-1 block text-[9.5px] font-semibold tracking-[.2em] text-white/45">CIVIL SERVICES</span>
          </span>
        </Link>
        <button className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 lg:hidden" onClick={onClose} aria-label="Close menu"><Icon name="close" size={18} /></button>
      </div>

      <nav className="scrollbar-none relative flex-1 overflow-y-auto px-3 pb-4 pt-3">
        <NavLink href="/" label="Dashboard" icon="dashboard" active={pathname === '/'} />
        {moduleGroups.map(group => (
          <div key={group} className="mt-5">
            <div className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-[.18em] text-white/35">{group}</div>
            {modules.filter(m => m.group === group).map(m => (
              <NavLink key={m.slug} href={moduleHref(m)} label={m.nav} icon={m.icon} active={isActive(pathname, moduleHref(m))} badge={m.slug === 'revision' ? '12' : undefined} />
            ))}
          </div>
        ))}
      </nav>

      <div className="relative space-y-3 p-3">
        <div className="rounded-2xl border border-white/10 bg-white/[.04] p-3.5">
          <div className="flex items-center gap-3">
            <ProgressRing value={68} size={42} stroke={4} className="text-saffron-400" track="text-white/10">
              <span className="text-[10px] font-bold">68%</span>
            </ProgressRing>
            <div>
              <div className="text-[12px] font-semibold">Today’s goal</div>
              <div className="text-[11px] text-white/50">2h 45m of 4h studied</div>
            </div>
          </div>
        </div>
        <Link href="/settings" className={`flex items-center gap-3 rounded-xl p-2 transition hover:bg-white/[.06] ${pathname === '/settings' ? 'bg-white/[.08]' : ''}`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-[#8b5cf6] text-[12px] font-bold">{student.initials}</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-semibold">{student.name}</span>
            <span className="block truncate text-[11px] text-white/45">{student.role}</span>
          </span>
          <Icon name="settings" size={16} className="text-white/40" />
        </Link>
      </div>
    </aside>
  );
}

function NavLink({ href, label, icon, active, badge }: { href: string; label: string; icon: string; active: boolean; badge?: string }) {
  return (
    <Link
      href={href} aria-current={active ? 'page' : undefined}
      className={`group relative mb-0.5 flex h-10 items-center gap-3 rounded-xl px-3 text-[13.5px] transition-all duration-200 ${active ? 'bg-white/[.09] font-semibold text-white' : 'text-white/60 hover:bg-white/[.05] hover:text-white'}`}
    >
      <span className={`absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-saffron-400 transition-all duration-300 ${active ? 'opacity-100 shadow-[0_0_12px_rgba(249,164,58,.8)]' : 'scale-y-0 opacity-0'}`} />
      <Icon name={icon} size={18} className={`transition-transform duration-200 group-hover:scale-110 ${active ? 'text-saffron-400' : ''}`} />
      <span className="flex-1">{label}</span>
      {badge && <span className="rounded-full bg-saffron/20 px-2 py-0.5 text-[10px] font-bold text-saffron-400">{badge}</span>}
    </Link>
  );
}

function Notifications() {
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)} aria-label="Notifications" aria-expanded={open}
        className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-muted shadow-card transition hover:border-brand-200 hover:text-brand"
      >
        <Icon name="bell" size={18} />
        {unread && (
          <span className="absolute right-2.5 top-2.5 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-saffron opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-saffron" />
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 top-12 z-50 w-[min(340px,calc(100vw-32px))] origin-top-right animate-scale-in overflow-hidden rounded-2xl border border-line bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <div className="text-[14px] font-semibold">Notifications</div>
            {unread && <button onClick={() => setUnread(false)} className="text-[12px] font-semibold text-brand hover:underline">Mark all read</button>}
          </div>
          <ul>
            {notifications.map((n, i) => (
              <li key={n.title} className="flex animate-fade-up gap-3 border-b border-line/60 px-4 py-3 last:border-0" style={{ animationDelay: `${i * 50}ms` }}>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand"><Icon name={n.icon} size={15} /></span>
                <div className="min-w-0 flex-1">
                  <p className={`text-[13px] leading-snug ${unread ? 'font-semibold text-ink' : 'text-muted'}`}>{n.title}</p>
                  <p className="mt-0.5 text-[11px] text-subtle">{n.time}</p>
                </div>
                {unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function MobileTabs({ pathname }: { pathname: string }) {
  const tabs = [
    { label: 'Home', href: '/', icon: 'dashboard' },
    { label: 'Classes', href: '/classes', icon: 'book' },
    { label: 'Tutor', href: '/modules/ai-tutor', icon: 'spark' },
    { label: 'Prelims', href: '/modules/prelims', icon: 'target' },
    { label: 'Revise', href: '/modules/revision', icon: 'repeat' },
  ];
  return (
    <nav aria-label="Quick navigation" className="fixed inset-x-3 bottom-3 z-30 grid grid-cols-5 rounded-2xl border border-white/10 bg-night/95 p-1.5 pb-[max(.375rem,env(safe-area-inset-bottom))] shadow-2xl backdrop-blur-xl lg:hidden">
      {tabs.map(t => {
        const active = isActive(pathname, t.href);
        return (
          <Link key={t.href} href={t.href} className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10px] font-medium transition-all ${active ? 'bg-white/10 text-saffron-400' : 'text-white/55'}`}>
            <Icon name={t.icon} size={19} className={active ? 'animate-pop' : ''} />
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
