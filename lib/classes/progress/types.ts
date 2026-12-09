/**
 * Learning progress model, shared by prepared lessons and live AI teaching.
 * Kept flat and serialisable so it can be synchronised with a backend later
 * (each record carries ISO timestamps for last-write-wins merging).
 */
import type { FormatId } from '../types';
import type { TeachingSessionRecord, TeachingStyle } from '../teaching/types';

export type FormatProgress = {
  /** Seconds watched/listened, or parts read for text formats (scaled to the format duration). */
  position: number;
  duration: number;
  completed: boolean;
  updatedAt: string;
};

export type QuizProgress = { answers: Record<string, number>; correct: number; total: number; updatedAt: string };

export type LessonProgress = {
  lessonId: string;
  formats: Partial<Record<FormatId, FormatProgress>>;
  lastFormat?: FormatId;
  completedAt?: string;
  quiz?: QuizProgress;
  sessionIds: string[];
  secondsSpent: number;
  startedAt: string;
  updatedAt: string;
};

export type ActivityKind = 'studied' | 'completed' | 'quiz' | 'session';

export type ActivityEvent = { id: string; kind: ActivityKind; lessonId: string; format?: FormatId; detail: string; at: string };

export type ClassesState = {
  version: 1;
  lessons: Record<string, LessonProgress>;
  sessions: Record<string, TeachingSessionRecord>;
  activity: ActivityEvent[];
  preferredStyle: TeachingStyle;
  /** True when the state was seeded with demonstration progress. */
  demoSeeded: boolean;
};

export type LessonState = 'not-started' | 'in-progress' | 'completed';
