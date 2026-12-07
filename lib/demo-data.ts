// Sample content for the frontend preview. Replace with real data once a backend exists.

export const student = { name: 'Aarav Sharma', firstName: 'Aarav', initials: 'AS', role: 'UPSC Aspirant · CSE 2027' };

export const kpis = [
  { label: 'Syllabus covered', value: 28, suffix: '%', note: 'Across 9 subjects', icon: 'book', ring: 28, trend: '+4% this month' },
  { label: 'Study time this week', value: 18.7, decimals: 1, suffix: 'h', note: 'Goal: 24h', icon: 'clock', ring: 78, trend: '+2.3h vs last week' },
  { label: 'Prelims accuracy', value: 71, suffix: '%', note: 'Last 300 questions', icon: 'target', ring: 71, trend: '+6% in 30 days' },
  { label: 'Study streak', value: 12, suffix: ' days', note: 'Best: 18 days', icon: 'flame', ring: null, trend: 'Keep it going' },
] as const;

export const weeklyHours = [
  { day: 'Mon', hours: 2.5 }, { day: 'Tue', hours: 3.2 }, { day: 'Wed', hours: 1.5 }, { day: 'Thu', hours: 4 },
  { day: 'Fri', hours: 2.8 }, { day: 'Sat', hours: 3.5 }, { day: 'Sun', hours: 1.2 },
];

export const todaysPlan = [
  { time: '09:00', title: 'Parliamentary committees', meta: 'Indian Polity · Lesson', duration: '60 min', icon: 'book' },
  { time: '11:00', title: 'Fundamental Rights', meta: 'Prelims · 15 questions', duration: '35 min', icon: 'target' },
  { time: '14:30', title: 'Urban heat resilience', meta: 'Current Affairs · Read & note', duration: '40 min', icon: 'news' },
  { time: '16:00', title: 'Directive Principles', meta: 'Revision · Flashcards', duration: '20 min', icon: 'repeat' },
];

export const subjects = [
  { name: 'Indian Polity', progress: 64 },
  { name: 'Modern History', progress: 48 },
  { name: 'Geography', progress: 36 },
  { name: 'Economy', progress: 29 },
  { name: 'Environment', progress: 22 },
];

export const affairs = [
  { title: 'Understanding the role of parliamentary committees', tag: 'Polity', paper: 'GS II', read: '6 min' },
  { title: 'India’s approach to urban heat resilience', tag: 'Environment', paper: 'GS III', read: '8 min' },
  { title: 'What a changing food basket tells us about inflation', tag: 'Economy', paper: 'GS III', read: '7 min' },
];

export const notifications = [
  { title: '12 flashcards are due for revision', time: '10 min ago', icon: 'repeat' },
  { title: 'Your Mains answer has been reviewed', time: '2 h ago', icon: 'pen' },
  { title: 'New current affairs digest is ready', time: 'Today, 7:00', icon: 'news' },
];

export const quotes = [
  'Small, steady steps build lasting understanding.',
  'Consistency outlasts intensity.',
  'Understand first, then remember.',
];
