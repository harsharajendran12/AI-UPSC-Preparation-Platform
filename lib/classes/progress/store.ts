/**
 * Client-side learning progress store.
 *
 * A tiny external store (for `useSyncExternalStore`) persisted to localStorage.
 * All writes go through the exported actions, so swapping localStorage for an API
 * later only changes `load` / `persist`.
 */
import type { FormatId } from '../types';
import type { CheckResult, TeachingSessionRecord, TeachingStyle } from '../teaching/types';
import { formatSeconds, getLesson } from '../meta';
import type { ActivityEvent, ActivityKind, ClassesState, LessonProgress } from './types';

const STORAGE_KEY = 'sutra.classes.v1';
const MAX_ACTIVITY = 40;

const emptyState = (): ClassesState => ({ version: 1, lessons: {}, sessions: {}, activity: [], preferredStyle: 'beginner', demoSeeded: false });

/** Rendered on the server and during hydration; components treat it as "not loaded yet". */
export const SERVER_STATE: ClassesState = Object.freeze(emptyState()) as ClassesState;

let state: ClassesState | null = null;
const listeners = new Set<() => void>();

const nowIso = () => new Date().toISOString();
const uid = (prefix: string) => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

// ——— Demonstration seed ——————————————————————————————————————————————
// A few sample records so that "Continue learning" and progress views have
// something to show on first visit. Clearly labelled as demo data in the UI.
function seed(): ClassesState {
  const s = emptyState();
  const ago = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();
  const put = (lessonId: string, format: FormatId, fraction: number, hoursAgo: number, spent: number) => {
    const lesson = getLesson(lessonId);
    if (!lesson) return;
    const duration = formatSeconds(lesson, format);
    const lp: LessonProgress = s.lessons[lessonId] ?? { lessonId, formats: {}, sessionIds: [], secondsSpent: 0, startedAt: ago(hoursAgo + 24), updatedAt: ago(hoursAgo) };
    lp.formats[format] = { position: Math.round(duration * fraction), duration, completed: fraction >= 0.95, updatedAt: ago(hoursAgo) };
    lp.lastFormat = format;
    lp.secondsSpent += spent;
    lp.updatedAt = ago(hoursAgo);
    s.lessons[lessonId] = lp;
  };
  put('preamble-philosophy', 'video', 1, 50, 1250);
  s.lessons['preamble-philosophy'].completedAt = ago(50);
  s.lessons['preamble-philosophy'].quiz = { answers: { p1: 1, p2: 2, p3: 2, p4: 1 }, correct: 3, total: 4, updatedAt: ago(49) };
  put('fundamental-rights-overview', 'audio', 0.3, 28, 420);
  put('president-of-india', 'video', 0.58, 3, 780);
  s.activity = [
    { id: 'seed-1', kind: 'studied', lessonId: 'president-of-india', format: 'video', detail: 'Watched 58% of the video class', at: ago(3) },
    { id: 'seed-2', kind: 'studied', lessonId: 'fundamental-rights-overview', format: 'audio', detail: 'Listened to 30% of the audio lesson', at: ago(28) },
    { id: 'seed-3', kind: 'quiz', lessonId: 'preamble-philosophy', detail: 'Understanding check · 3 of 4 correct', at: ago(49) },
    { id: 'seed-4', kind: 'completed', lessonId: 'preamble-philosophy', detail: 'Completed the lesson', at: ago(50) },
  ];
  s.demoSeeded = true;
  return s;
}

function load(): ClassesState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ClassesState;
      if (parsed?.version === 1) return { ...emptyState(), ...parsed };
    }
  } catch { /* corrupted or unavailable storage — start fresh */ }
  const seeded = seed();
  persist(seeded);
  return seeded;
}

function persist(next: ClassesState) {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* storage full or blocked */ }
}

function emit() { listeners.forEach(l => l()); }

function commit(mutator: (draft: ClassesState) => void) {
  const current = getSnapshot();
  const draft: ClassesState = structuredClone(current);
  mutator(draft);
  state = draft;
  persist(draft);
  emit();
}

export function getSnapshot(): ClassesState {
  if (typeof window === 'undefined') return SERVER_STATE;
  if (!state) state = load();
  return state;
}

export const getServerSnapshot = () => SERVER_STATE;

// Keeps several open tabs in step.
const onStorage = (e: StorageEvent) => { if (e.key === STORAGE_KEY) { state = null; emit(); } };

export function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener('storage', onStorage);
  };
}

// ——— Helpers ————————————————————————————————————————————————————————
function ensureLesson(draft: ClassesState, lessonId: string): LessonProgress {
  const at = nowIso();
  draft.lessons[lessonId] ??= { lessonId, formats: {}, sessionIds: [], secondsSpent: 0, startedAt: at, updatedAt: at };
  return draft.lessons[lessonId];
}

/** Adds an activity event, merging with a recent event of the same kind for the same lesson. */
function log(draft: ClassesState, kind: ActivityKind, lessonId: string, detail: string, format?: FormatId) {
  const at = nowIso();
  const recent = draft.activity[0];
  if (recent && recent.kind === kind && recent.lessonId === lessonId && recent.format === format && Date.now() - Date.parse(recent.at) < 30 * 60_000) {
    recent.detail = detail;
    recent.at = at;
    return;
  }
  const event: ActivityEvent = { id: uid('a'), kind, lessonId, format, detail, at };
  draft.activity = [event, ...draft.activity].slice(0, MAX_ACTIVITY);
}

const verbFor: Record<FormatId, string> = { video: 'Watched', animation: 'Watched', audio: 'Listened to', podcast: 'Listened to', story: 'Read', mnemonic: 'Practised' };
const nounFor: Record<FormatId, string> = { video: 'the video class', animation: 'the animated explanation', audio: 'the audio lesson', podcast: 'the podcast', story: 'the story', mnemonic: 'the memory technique' };

// ——— Actions ————————————————————————————————————————————————————————
export function recordFormatProgress(lessonId: string, format: FormatId, position: number, duration: number, secondsSpent = 0) {
  commit(draft => {
    const lp = ensureLesson(draft, lessonId);
    const prev = lp.formats[format];
    const completed = (prev?.completed ?? false) || position >= duration * 0.95;
    lp.formats[format] = { position: Math.min(position, duration), duration, completed, updatedAt: nowIso() };
    lp.lastFormat = format;
    lp.secondsSpent += Math.max(0, Math.round(secondsSpent));
    lp.updatedAt = nowIso();
    const pct = Math.round((Math.min(position, duration) / duration) * 100);
    log(draft, 'studied', lessonId, completed ? `Finished ${nounFor[format]}` : `${verbFor[format]} ${pct}% of ${nounFor[format]}`, format);
    if (completed && !lp.completedAt && (format === 'video' || format === 'audio')) {
      lp.completedAt = nowIso();
      log(draft, 'completed', lessonId, 'Completed the lesson');
    }
  });
}

export function setLastFormat(lessonId: string, format: FormatId) {
  commit(draft => { const lp = ensureLesson(draft, lessonId); lp.lastFormat = format; lp.updatedAt = nowIso(); });
}

export function setLessonComplete(lessonId: string, complete: boolean) {
  commit(draft => {
    const lp = ensureLesson(draft, lessonId);
    lp.completedAt = complete ? nowIso() : undefined;
    lp.updatedAt = nowIso();
    if (complete) log(draft, 'completed', lessonId, 'Marked the lesson as complete');
  });
}

export function recordQuizAnswer(lessonId: string, questionId: string, choice: number, isCorrect: boolean, total: number) {
  commit(draft => {
    const lp = ensureLesson(draft, lessonId);
    const quiz = lp.quiz ?? { answers: {}, correct: 0, total, updatedAt: nowIso() };
    if (quiz.answers[questionId] === undefined) {
      quiz.answers[questionId] = choice;
      if (isCorrect) quiz.correct += 1;
    }
    quiz.total = total;
    quiz.updatedAt = nowIso();
    lp.quiz = quiz;
    lp.updatedAt = nowIso();
    const answered = Object.keys(quiz.answers).length;
    log(draft, 'quiz', lessonId, `Understanding check · ${quiz.correct} of ${answered} correct`);
  });
}

export function resetQuiz(lessonId: string) {
  commit(draft => { const lp = draft.lessons[lessonId]; if (lp) lp.quiz = undefined; });
}

export function setPreferredStyle(style: TeachingStyle) {
  commit(draft => { draft.preferredStyle = style; });
}

export function startSession(lessonId: string, style: TeachingStyle): TeachingSessionRecord {
  const record: TeachingSessionRecord = { id: uid('s'), lessonId, startedAt: nowIso(), style, turns: [], checks: [], conceptsCovered: [] };
  commit(draft => {
    draft.sessions[record.id] = record;
    const lp = ensureLesson(draft, lessonId);
    lp.sessionIds = [...lp.sessionIds, record.id];
    lp.updatedAt = nowIso();
  });
  return record;
}

export function saveSession(record: TeachingSessionRecord) {
  commit(draft => { draft.sessions[record.id] = record; });
}

export function endSession(record: TeachingSessionRecord) {
  commit(draft => {
    draft.sessions[record.id] = record;
    const lp = ensureLesson(draft, record.lessonId);
    const seconds = Math.max(0, (Date.parse(record.endedAt ?? nowIso()) - Date.parse(record.startedAt)) / 1000);
    lp.secondsSpent += Math.round(Math.min(seconds, 3 * 3600));
    lp.updatedAt = nowIso();
    const asked = record.turns.filter(t => t.role === 'student' && t.kind === 'question').length;
    log(draft, 'session', record.lessonId, `Live AI teaching · ${record.conceptsCovered.length} concept${record.conceptsCovered.length === 1 ? '' : 's'}, ${asked} question${asked === 1 ? '' : 's'}`);
  });
}

export function discardSession(sessionId: string) {
  commit(draft => {
    const record = draft.sessions[sessionId];
    if (!record) return;
    delete draft.sessions[sessionId];
    const lp = draft.lessons[record.lessonId];
    if (lp) lp.sessionIds = lp.sessionIds.filter(id => id !== sessionId);
  });
}

export function resetAllProgress(withDemo: boolean) {
  const next = withDemo ? seed() : emptyState();
  state = next;
  persist(next);
  emit();
}

export type { CheckResult };
