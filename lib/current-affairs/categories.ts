import type { CategoryId, Paper, SourceKind } from './types';

export type CategoryMeta = { id: CategoryId; label: string; papers: Paper[]; icon: string; chip: string };

/** Syllabus areas, in the order they appear in the General Studies papers. Chip classes are written in full for Tailwind. */
export const categories: CategoryMeta[] = [
  { id: 'culture', label: 'History, Art & Culture', papers: ['GS I'], icon: 'columns', chip: 'bg-amber-50 text-amber-700' },
  { id: 'geography', label: 'Geography', papers: ['GS I'], icon: 'compass', chip: 'bg-teal-50 text-teal-700' },
  { id: 'social', label: 'Society & Social Justice', papers: ['GS I', 'GS II'], icon: 'users', chip: 'bg-pink-50 text-pink-700' },
  { id: 'polity', label: 'Polity & Constitution', papers: ['GS II'], icon: 'landmark', chip: 'bg-brand-50 text-brand-700' },
  { id: 'governance', label: 'Governance & Schemes', papers: ['GS II'], icon: 'building', chip: 'bg-indigo-50 text-indigo-700' },
  { id: 'ir', label: 'International Relations', papers: ['GS II'], icon: 'globe', chip: 'bg-sky-50 text-sky-700' },
  { id: 'economy', label: 'Economy', papers: ['GS III'], icon: 'trend', chip: 'bg-emerald-50 text-emerald-700' },
  { id: 'agriculture', label: 'Agriculture', papers: ['GS III'], icon: 'leaf', chip: 'bg-lime-50 text-lime-700' },
  { id: 'environment', label: 'Environment & Ecology', papers: ['GS III'], icon: 'leaf', chip: 'bg-green-50 text-green-700' },
  { id: 'science', label: 'Science & Technology', papers: ['GS III'], icon: 'atom', chip: 'bg-violet-50 text-violet-700' },
  { id: 'security', label: 'Security & Defence', papers: ['GS III'], icon: 'shield', chip: 'bg-slate-100 text-slate-700' },
  { id: 'disaster', label: 'Disaster Management', papers: ['GS III'], icon: 'info', chip: 'bg-orange-50 text-orange-700' },
];

export const categoryById = Object.fromEntries(categories.map(c => [c.id, c])) as Record<CategoryId, CategoryMeta>;

export const papers: Paper[] = ['Prelims', 'GS I', 'GS II', 'GS III', 'GS IV'];

export const sourceKinds: { id: SourceKind; label: string; note: string }[] = [
  { id: 'official', label: 'Official', note: 'Government, Parliament, regulators, courts and UN bodies' },
  { id: 'newspaper', label: 'Newspapers', note: 'National dailies and news outlets' },
  { id: 'analysis', label: 'Analysis', note: 'Explainers, editorials and specialist outlets' },
  { id: 'upsc', label: 'UPSC digests', note: 'Examination-focused current affairs' },
];
