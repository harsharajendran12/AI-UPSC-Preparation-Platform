'use client';
import { useMemo, useSyncExternalStore } from 'react';
import type { LessonMeta } from '../types';
import { availableLessons, getLesson, isAvailable, lessonsInSubject, subjects } from '../meta';
import { getServerSnapshot, getSnapshot, SERVER_STATE, subscribe } from './store';
import type { ClassesState, LessonProgress, LessonState } from './types';

/** The whole progress state, plus whether it has loaded on the client yet. */
export function useClassesState(): { state: ClassesState; ready: boolean } {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { state, ready: state !== SERVER_STATE };
}

export function lessonPercent(lp: LessonProgress | undefined): number {
  if (!lp) return 0;
  if (lp.completedAt) return 100;
  const values = Object.values(lp.formats).map(f => (f!.completed ? 100 : (f!.position / Math.max(1, f!.duration)) * 100));
  return Math.round(Math.max(0, ...values));
}

export function lessonState(lp: LessonProgress | undefined): LessonState {
  if (!lp) return 'not-started';
  if (lp.completedAt) return 'completed';
  return lessonPercent(lp) > 0 || lp.sessionIds.length > 0 || lp.quiz ? 'in-progress' : 'not-started';
}

export function useLessonProgress(lessonId: string) {
  const { state, ready } = useClassesState();
  const progress = state.lessons[lessonId];
  return { progress, percent: lessonPercent(progress), status: lessonState(progress), ready, sessions: (progress?.sessionIds ?? []).map(id => state.sessions[id]).filter(Boolean) };
}

/** Progress across a list of lessons (only available lessons count). */
export function aggregate(state: ClassesState, lessons: LessonMeta[]) {
  const counted = lessons.filter(isAvailable);
  const completed = counted.filter(l => lessonState(state.lessons[l.id]) === 'completed').length;
  const started = counted.filter(l => lessonState(state.lessons[l.id]) !== 'not-started').length;
  const percent = counted.length ? Math.round(counted.reduce((n, l) => n + lessonPercent(state.lessons[l.id]), 0) / counted.length) : 0;
  return { total: counted.length, completed, started, percent };
}

export function useOverview() {
  const { state, ready } = useClassesState();
  return useMemo(() => {
    const touched = (l: LessonMeta) => lessonState(state.lessons[l.id]) !== 'not-started';
    const done = (l: LessonMeta) => lessonState(state.lessons[l.id]) === 'completed';

    let chaptersCompleted = 0, chaptersWithContent = 0, topicsCompleted = 0, topicsWithContent = 0;
    for (const s of subjects) {
      for (const c of s.chapters) {
        const chapterLessons = c.topics.flatMap(t => t.lessonIds).map(id => getLesson(id)!).filter(isAvailable);
        if (chapterLessons.length) { chaptersWithContent++; if (chapterLessons.every(done)) chaptersCompleted++; }
        for (const t of c.topics) {
          const tl = t.lessonIds.map(id => getLesson(id)!).filter(isAvailable);
          if (tl.length) { topicsWithContent++; if (tl.every(done)) topicsCompleted++; }
        }
      }
    }
    const subjectsExplored = subjects.filter(s => lessonsInSubject(s.id).some(touched)).length;
    const seconds = Object.values(state.lessons).reduce((n, lp) => n + lp.secondsSpent, 0);

    const continueLesson = Object.values(state.lessons)
      .filter(lp => !lp.completedAt && lessonPercent(lp) > 0 && getLesson(lp.lessonId))
      .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))[0];

    const sessions = Object.values(state.sessions).filter(s => s.endedAt).sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt));

    return {
      ready,
      subjectsExplored, subjectsTotal: subjects.length,
      chaptersCompleted, chaptersWithContent,
      topicsCompleted, topicsWithContent,
      lessonsCompleted: availableLessons.filter(done).length, lessonsAvailable: availableLessons.length,
      seconds,
      activity: state.activity,
      continueLesson,
      sessions,
      demoSeeded: state.demoSeeded,
    };
  }, [state, ready]);
}

export function formatStudyTime(seconds: number) {
  const m = Math.round(seconds / 60);
  if (m < 60) return `${m}m`;
  return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
}

export function relativeTime(iso: string, now = Date.now()) {
  const diff = Math.max(0, now - Date.parse(iso));
  const m = Math.round(diff / 60_000);
  if (m < 1) return 'Just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? 'Yesterday' : `${d} days ago`;
}
