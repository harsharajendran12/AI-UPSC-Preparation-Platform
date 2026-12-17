/** Where a story came from, which says how far to trust it and why it matters. */
export type SourceKind =
  | 'official'   // Government, regulators, Parliament, courts, UN bodies — often never reported in newspapers
  | 'newspaper'  // National dailies and wires
  | 'analysis'   // Explainers, editorials and specialist outlets
  | 'upsc';      // Examination-focused current affairs digests

export type CategoryId =
  | 'polity' | 'governance' | 'social' | 'ir' | 'economy' | 'agriculture'
  | 'environment' | 'science' | 'security' | 'disaster' | 'culture' | 'geography';

export type Paper = 'Prelims' | 'GS I' | 'GS II' | 'GS III' | 'GS IV';

/** Prelims-style fact types that are easy to miss in a normal reading of the news. */
export type FactTag = 'Report & Index' | 'Scheme' | 'Award & Appointment' | 'Species & Protected Area' | 'Legislation' | 'Judgment' | 'Agreement' | 'Exercise' | 'Mission & Launch' | 'Heritage & GI';

export type Coverage = { source: string; url: string; kind: SourceKind };

/** An AI-written study note on a story: what happened and why it matters for the examination. */
export type Brief = {
  /** False when the story turns out not to be examinable; such stories are set aside. */
  relevant: boolean;
  summary: string;
  why: string;
  /** Facts worth remembering for the preliminary examination. */
  prelims: string[];
  /** A Mains-style question the story could prompt. */
  mains: string;
};

export type Story = {
  id: string;
  title: string;
  summary: string;
  url: string;
  source: string;
  kind: SourceKind;
  /** ISO timestamp. */
  publishedAt: string;
  categories: CategoryId[];
  papers: Paper[];
  tags: FactTag[];
  /** Every outlet that carried this story, the primary one first. */
  coverage: Coverage[];
  /** Higher is more examination-relevant. */
  score: number;
  brief?: Brief;
};

export type NewsDay = {
  /** YYYY-MM-DD in India Standard Time, or null for the rolling latest view. */
  date: string | null;
  generatedAt: string;
  stories: Story[];
  sourcesOk: number;
  sourcesTotal: number;
  /** How many stories came from the archive rather than today's feeds. */
  archived: number;
  /** Whether AI study notes are switched on for this deployment. */
  briefs: boolean;
  mode: 'public' | 'all';
};
