export type ModuleGroup = 'Learn' | 'Practise' | 'Grow';

export type Accent = 'brand' | 'saffron' | 'jade' | 'rose' | 'sky' | 'violet';

export type ModuleItem = { title: string; meta: string; duration: string };

export type Module = {
  slug: string;
  title: string;
  nav: string;
  group: ModuleGroup;
  description: string;
  icon: string;
  eyebrow: string;
  action: string;
  accent: Accent;
  stats: { label: string; value: string }[];
  progress: number;
  items: ModuleItem[];
  /** Dedicated route for modules that have outgrown the generic module page. */
  href?: string;
};

/** Tailwind classes per accent, written out in full so the compiler keeps them. */
export const accentStyles: Record<Accent, { soft: string; text: string; bar: string; gradient: string }> = {
  brand: { soft: 'bg-brand-50', text: 'text-brand', bar: 'bg-brand', gradient: 'from-brand-600 via-brand to-[#7c6cf5]' },
  saffron: { soft: 'bg-saffron-50', text: 'text-saffron-600', bar: 'bg-saffron', gradient: 'from-[#b75d06] via-saffron to-[#f6b75e]' },
  jade: { soft: 'bg-jade-50', text: 'text-jade', bar: 'bg-jade', gradient: 'from-[#0b6e4f] via-jade to-[#3cc596]' },
  rose: { soft: 'bg-rose-50', text: 'text-rose', bar: 'bg-rose', gradient: 'from-[#a3283e] via-rose to-[#ee7c8f]' },
  sky: { soft: 'bg-sky-50', text: 'text-sky-600', bar: 'bg-sky-500', gradient: 'from-sky-700 via-sky-500 to-cyan-400' },
  violet: { soft: 'bg-violet-50', text: 'text-violet-600', bar: 'bg-violet-500', gradient: 'from-violet-700 via-violet-500 to-fuchsia-400' },
};

export const modules: Module[] = [
  {
    slug: 'ai-classes', title: 'AI Classes', nav: 'Classes', group: 'Learn', icon: 'book', accent: 'brand', href: '/classes',
    description: 'Build strong foundations with clear, syllabus-aligned lessons that meet you where you are.',
    eyebrow: 'Learn with clarity', action: 'Explore classes', progress: 42,
    stats: [{ label: 'Lessons', value: '214' }, { label: 'Completed', value: '68' }, { label: 'Hours', value: '41' }],
    items: [
      { title: 'Indian Polity · Constitutional framework', meta: 'Chapter 04 · 6 lessons', duration: '1h 20m' },
      { title: 'Modern History · The freedom movement', meta: 'Chapter 07 · 8 lessons', duration: '2h 05m' },
      { title: 'Geography · Monsoon and climate systems', meta: 'Chapter 03 · 5 lessons', duration: '1h 10m' },
    ],
  },
  {
    slug: 'ai-tutor', title: 'AI Tutor', nav: 'AI Tutor', group: 'Learn', icon: 'spark', accent: 'violet',
    description: 'A patient study companion for the questions that come up along your preparation journey.',
    eyebrow: 'Ask, explore, understand', action: 'Start a conversation', progress: 0,
    stats: [{ label: 'Sessions', value: '23' }, { label: 'Concepts', value: '57' }, { label: 'Saved notes', value: '14' }],
    items: [
      { title: 'Explain the basic structure doctrine', meta: 'Polity · Suggested', duration: '5 min' },
      { title: 'Connect inflation and monetary policy', meta: 'Economy · Suggested', duration: '8 min' },
      { title: 'Quiz me on fundamental rights', meta: 'Polity · Quick quiz', duration: '10 min' },
    ],
  },
  {
    slug: 'current-affairs', title: 'Current Affairs', nav: 'Current Affairs', group: 'Learn', icon: 'news', accent: 'sky', href: '/current-affairs',
    description: 'Connect the news to the syllabus with concise context and clear examination relevance.',
    eyebrow: 'Context for the exam', action: 'Browse the digest', progress: 64,
    stats: [{ label: 'This week', value: '18' }, { label: 'Read', value: '12' }, { label: 'Notes', value: '9' }],
    items: [
      { title: 'Governance · Public service delivery', meta: 'GS II · Explainer', duration: '6 min' },
      { title: 'Economy · Monetary policy framework', meta: 'GS III · Explainer', duration: '7 min' },
      { title: 'Environment · Global climate action', meta: 'GS III · Analysis', duration: '9 min' },
    ],
  },
  {
    slug: 'prelims', title: 'Prelims Practice', nav: 'Prelims', group: 'Practise', icon: 'target', accent: 'saffron',
    description: 'Practise objective questions, understand your errors and build the judgement the exam rewards.',
    eyebrow: 'Practise with purpose', action: 'Begin a practice set', progress: 56,
    stats: [{ label: 'Attempted', value: '1,240' }, { label: 'Accuracy', value: '71%' }, { label: 'Mocks', value: '6' }],
    items: [
      { title: 'Daily mixed practice', meta: '15 questions · All subjects', duration: '20 min' },
      { title: 'Indian Polity · Fundamental Rights', meta: '25 questions · Topic test', duration: '30 min' },
      { title: 'Environment · Biodiversity and conservation', meta: '20 questions · Topic test', duration: '25 min' },
    ],
  },
  {
    slug: 'mains', title: 'Mains Answer Writing', nav: 'Mains', group: 'Practise', icon: 'pen', accent: 'rose',
    description: 'Turn what you know into structured, relevant answers under exam conditions.',
    eyebrow: 'Write with structure', action: 'Write an answer', progress: 31,
    stats: [{ label: 'Answers', value: '38' }, { label: 'Avg. score', value: '6.4' }, { label: 'Streak', value: '5d' }],
    items: [
      { title: 'Daily question · GS Paper II', meta: '250 words · Governance', duration: '15 min' },
      { title: 'Introduction and conclusion practice', meta: 'Skill drill · 5 prompts', duration: '20 min' },
      { title: 'Review your answer framework', meta: 'Guided review', duration: '10 min' },
    ],
  },
  {
    slug: 'revision', title: 'Revision Centre', nav: 'Revision', group: 'Practise', icon: 'repeat', accent: 'jade',
    description: 'Return to important ideas at the right time and make recall part of your daily rhythm.',
    eyebrow: 'Make knowledge stick', action: 'Start a review', progress: 73,
    stats: [{ label: 'Due today', value: '12' }, { label: 'Mastered', value: '486' }, { label: 'Retention', value: '84%' }],
    items: [
      { title: 'Due today · 12 flashcards', meta: 'Mixed subjects', duration: '10 min' },
      { title: 'Polity · Directive Principles', meta: '24 cards', duration: '12 min' },
      { title: 'Economy · Fiscal deficit', meta: '18 cards', duration: '9 min' },
    ],
  },
  {
    slug: 'interview', title: 'Interview Preparation', nav: 'Interview', group: 'Grow', icon: 'chat', accent: 'violet',
    description: 'Develop the clarity, composure and self-awareness to express your perspective with confidence.',
    eyebrow: 'Prepare to be yourself', action: 'Explore practice', progress: 12,
    stats: [{ label: 'Mock boards', value: '2' }, { label: 'DAF prompts', value: '30' }, { label: 'Reflections', value: '8' }],
    items: [
      { title: 'DAF reflection prompts', meta: 'Self-awareness', duration: '20 min' },
      { title: 'Situational judgement practice', meta: 'Ethics · Case based', duration: '25 min' },
      { title: 'Build a balanced opinion', meta: 'Current issues', duration: '15 min' },
    ],
  },
  {
    slug: 'study-planner', title: 'Study Planner', nav: 'Planner', group: 'Grow', icon: 'calendar', accent: 'brand',
    description: 'See your preparation as a whole, plan realistic study sessions and keep moving steadily.',
    eyebrow: 'A plan that adapts', action: 'Plan your week', progress: 58,
    stats: [{ label: 'Weekly goal', value: '24h' }, { label: 'Planned', value: '21h' }, { label: 'On track', value: '78%' }],
    items: [
      { title: 'Your weekly study rhythm', meta: '5 sessions planned', duration: 'This week' },
      { title: 'Syllabus progress by subject', meta: '9 subjects', duration: 'Overview' },
      { title: 'Upcoming revision sessions', meta: '3 scheduled', duration: 'Next 7 days' },
    ],
  },
  {
    slug: 'community', title: 'Community', nav: 'Community', group: 'Grow', icon: 'users', accent: 'jade',
    description: 'Learn alongside other aspirants through thoughtful discussion and shared preparation.',
    eyebrow: 'Prepare together', action: 'Explore discussions', progress: 0,
    stats: [{ label: 'Circles', value: '4' }, { label: 'Posts', value: '27' }, { label: 'Helpful votes', value: '112' }],
    items: [
      { title: 'How are you revising Polity?', meta: '48 replies · Discussion', duration: 'Active' },
      { title: 'Weekly answer writing circle', meta: '126 members', duration: 'Sundays' },
      { title: 'Share a useful resource', meta: 'Open thread', duration: 'New' },
    ],
  },
];

export const moduleGroups: ModuleGroup[] = ['Learn', 'Practise', 'Grow'];

export const getModule = (slug: string) => modules.find(m => m.slug === slug);

export const moduleHref = (m: Module) => m.href ?? `/modules/${m.slug}`;
