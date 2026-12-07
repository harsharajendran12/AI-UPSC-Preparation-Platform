'use client';
import { useState } from 'react';
import { Icon } from './icons';
import { SectionHeader, stagger } from './ui';
import type { ModuleItem } from '@/lib/modules';

export function ModuleActions({ items, soft, text, bar }: { items: ModuleItem[]; soft: string; text: string; bar: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const [started, setStarted] = useState<number[]>([]);

  return (
    <section id="recommended" className="card animate-fade-up scroll-mt-24 overflow-hidden" style={stagger(0, 0, 300)}>
      <SectionHeader eyebrow="A good place to begin" title="Recommended for you" aside={<span className="text-[12px] text-muted">{items.length} items</span>} />
      <ul className="p-3">
        {items.map((item, i) => {
          const isOpen = open === i;
          const isStarted = started.includes(i);
          return (
            <li key={item.title} className="animate-fade-up" style={stagger(i, 70, 380)}>
              <button
                onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
                className={`group flex w-full items-center gap-4 rounded-xl px-3 py-3.5 text-left transition-colors ${isOpen ? 'bg-canvas' : 'hover:bg-canvas'}`}
              >
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[13px] font-bold transition-all duration-300 ${isStarted ? 'bg-jade text-white' : isOpen ? `${bar} text-white` : `${soft} ${text}`}`}>
                  {isStarted ? <Icon name="tick" size={16} strokeWidth={2.6} className="animate-pop" /> : `0${i + 1}`}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14.5px] font-semibold text-ink">{item.title}</span>
                  <span className="mt-0.5 block text-[12px] text-muted">{item.meta}</span>
                </span>
                <span className="hidden items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-muted ring-1 ring-line sm:inline-flex"><Icon name="clock" size={12} />{item.duration}</span>
                <Icon name="chevron" size={16} className={`shrink-0 text-subtle transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} />
              </button>
              <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <div className="ml-[68px] mr-3 flex flex-wrap items-center gap-3 pb-4 pt-1">
                    <button onClick={() => setStarted(s => (s.includes(i) ? s : [...s, i]))} className="btn-primary h-9 text-[12.5px]">
                      {isStarted ? 'Added to today' : 'Start now'} <Icon name={isStarted ? 'tick' : 'arrow'} size={14} />
                    </button>
                    <button className="btn-ghost h-9 text-[12.5px]"><Icon name="bookmark" size={14} /> Save for later</button>
                    <span className="text-[11.5px] text-subtle">Sample content · frontend preview</span>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
