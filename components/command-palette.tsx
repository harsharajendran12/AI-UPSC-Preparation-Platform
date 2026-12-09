'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from './icons';
import { accentStyles, moduleHref, modules } from '@/lib/modules';

type Entry = { label: string; hint: string; href: string; icon: string; soft: string; text: string };

const entries: Entry[] = [
  { label: 'Dashboard', hint: 'Overview', href: '/', icon: 'dashboard', soft: 'bg-brand-50', text: 'text-brand' },
  ...modules.map(m => ({ label: m.title, hint: m.group, href: moduleHref(m), icon: m.icon, soft: accentStyles[m.accent].soft, text: accentStyles[m.accent].text })),
  { label: 'Settings', hint: 'Account', href: '/settings', icon: 'settings', soft: 'bg-[#f1efe9]', text: 'text-muted' },
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? entries.filter(e => `${e.label} ${e.hint}`.toLowerCase().includes(q)) : entries;
  }, [query]);

  useEffect(() => { setActive(0); }, [query]);
  useEffect(() => { if (open) setQuery(''); }, [open]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!open) return null;

  const go = (href: string) => { onClose(); router.push(href); };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(a + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => Math.max(a - 1, 0)); }
    if (e.key === 'Enter' && results[active]) go(results[active].href);
    if (e.key === 'Escape') onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Search">
      <button aria-label="Close search" className="absolute inset-0 animate-fade-in bg-night/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-[560px] animate-scale-in overflow-hidden rounded-2xl border border-line bg-white shadow-2xl" onKeyDown={onKeyDown}>
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Icon name="search" size={18} className="text-subtle" />
          <input
            autoFocus value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search modules, practice and tools…"
            className="h-14 min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-subtle"
            aria-controls="palette-results" aria-activedescendant={results[active] ? `palette-${active}` : undefined}
          />
          <kbd className="rounded-md border border-line px-1.5 py-0.5 text-[10px] text-subtle">ESC</kbd>
        </div>
        <div ref={listRef} id="palette-results" role="listbox" className="max-h-[360px] overflow-auto p-2">
          {results.map((e, i) => (
            <button
              key={e.href} id={`palette-${i}`} data-index={i} role="option" aria-selected={i === active}
              onMouseEnter={() => setActive(i)} onClick={() => go(e.href)}
              className={`flex w-full animate-fade-up items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${i === active ? 'bg-canvas' : ''}`}
              style={{ animationDelay: `${i * 18}ms` }}
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${e.soft} ${e.text}`}><Icon name={e.icon} size={17} /></span>
              <span className="flex-1">
                <span className="block text-[14px] font-medium text-ink">{e.label}</span>
                <span className="block text-[11px] text-muted">{e.hint}</span>
              </span>
              <Icon name="arrow" size={15} className={`text-subtle transition-all ${i === active ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0'}`} />
            </button>
          ))}
          {!results.length && <p className="px-3 py-10 text-center text-[13px] text-muted">No matches for “{query}”. Try a subject or module name.</p>}
        </div>
        <div className="flex items-center gap-4 border-t border-line bg-canvas/60 px-4 py-2.5 text-[11px] text-subtle">
          <span><kbd className="font-sans">↑↓</kbd> navigate</span><span><kbd className="font-sans">↵</kbd> open</span><span><kbd className="font-sans">esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}
