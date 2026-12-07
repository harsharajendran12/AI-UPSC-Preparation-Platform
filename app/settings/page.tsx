'use client';
import { useState } from 'react';
import { Icon } from '@/components/icons';
import { stagger } from '@/components/ui';
import { student } from '@/lib/demo-data';

type Pref = { key: string; label: string; note: string };

const groups: { title: string; icon: string; note: string; prefs: Pref[] }[] = [
  {
    title: 'Study preferences', icon: 'calendar', note: 'Reminders that help you keep a steady rhythm.',
    prefs: [
      { key: 'reminders', label: 'Study reminders', note: 'A gentle nudge before each planned session.' },
      { key: 'revision', label: 'Revision alerts', note: 'Tell me when flashcards are due.' },
      { key: 'digest', label: 'Daily current affairs digest', note: 'A short morning summary linked to the syllabus.' },
    ],
  },
  {
    title: 'Reports', icon: 'trend', note: 'Reflections on how your preparation is going.',
    prefs: [
      { key: 'weekly', label: 'Weekly preparation summary', note: 'Study time, completed topics and accuracy trends.' },
      { key: 'mock', label: 'Mock test analysis', note: 'A breakdown after every full-length test.' },
    ],
  },
];

export default function SettingsPage() {
  const [prefs, setPrefs] = useState<Record<string, boolean>>({ reminders: true, revision: true, digest: false, weekly: true, mock: true });
  const toggle = (k: string) => setPrefs(p => ({ ...p, [k]: !p[k] }));

  return (
    <div className="mx-auto max-w-[920px] space-y-6 px-4 py-6 md:px-8 md:py-10">
      <div className="animate-fade-up">
        <div className="eyebrow text-brand">Your account</div>
        <h1 className="mt-2 font-display text-[38px] font-medium tracking-[-.02em]">Settings</h1>
        <p className="mt-1 text-[14px] text-muted">Manage your profile and study preferences.</p>
      </div>

      <section className="card relative animate-fade-up overflow-hidden" style={stagger(1, 80)}>
        <div className="h-24 bg-gradient-to-r from-night via-night-3 to-brand" />
        <div className="flex flex-col gap-4 px-6 pb-6 sm:flex-row sm:items-end">
          <span className="-mt-10 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-[#8b5cf6] text-[24px] font-bold text-white shadow-glow ring-4 ring-white">{student.initials}</span>
          <div className="flex-1">
            <div className="text-[18px] font-semibold">{student.name}</div>
            <div className="text-[13px] text-muted">{student.role}</div>
          </div>
          <button className="btn-ghost"><Icon name="user" size={15} /> Edit profile</button>
        </div>
      </section>

      {groups.map((g, gi) => (
        <section key={g.title} className="card animate-fade-up overflow-hidden" style={stagger(gi + 2, 80)}>
          <div className="flex items-center gap-3 border-b border-line px-6 py-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand"><Icon name={g.icon} size={17} /></span>
            <div>
              <h2 className="text-[15px] font-semibold">{g.title}</h2>
              <p className="text-[12.5px] text-muted">{g.note}</p>
            </div>
          </div>
          {g.prefs.map(p => (
            <div key={p.key} className="flex items-center gap-4 border-b border-line/70 px-6 py-4 transition-colors last:border-0 hover:bg-canvas/60">
              <div className="min-w-0 flex-1">
                <h3 className="text-[14px] font-semibold">{p.label}</h3>
                <p className="mt-0.5 text-[12.5px] text-muted">{p.note}</p>
              </div>
              <Switch label={p.label} enabled={prefs[p.key]} onChange={() => toggle(p.key)} />
            </div>
          ))}
        </section>
      ))}

      <div className="flex animate-fade-up items-center gap-2 text-[12px] text-subtle" style={stagger(5, 80)}>
        <Icon name="shield" size={14} /> Settings in this preview are kept for the current session only.
      </div>
    </div>
  );
}

function Switch({ label, enabled, onChange }: { label: string; enabled: boolean; onChange: () => void }) {
  return (
    <button
      role="switch" aria-checked={enabled} aria-label={label} onClick={onChange}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 ${enabled ? 'bg-brand shadow-glow' : 'bg-[#d9d6ce]'}`}
    >
      <span className={`absolute left-0 top-1 h-5 w-5 rounded-full bg-white shadow-md transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  );
}
