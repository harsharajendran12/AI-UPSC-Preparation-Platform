/**
 * Contract between the AI teaching interface and whatever powers it.
 *
 * The UI only talks to a `TeachingService`. Today that is the deterministic mock in
 * `mock-service.ts`; later a real provider (called through a server route, never with keys
 * in the browser) can implement the same interface without any change to the interface.
 */
import type { Comparison, QuizQuestion } from '../types';

export type TeachingStyle = 'beginner' | 'detailed' | 'example' | 'exam' | 'revision';

export type TeachingAction = 'explain' | 'simpler' | 'example' | 'compare' | 'summarise' | 'ask' | 'test';

export type TeachingBlock =
  | { type: 'heading'; text: string }
  | { type: 'text'; text: string }
  | { type: 'points'; title?: string; items: string[] }
  | { type: 'example'; text: string }
  | { type: 'exam'; text: string }
  | { type: 'table'; comparison: Comparison }
  | { type: 'check'; question: QuizQuestion }
  | { type: 'note'; text: string };

export type TeacherTurn = {
  id: string;
  role: 'teacher';
  /** Short label of what the teacher is doing, e.g. "Explaining · Beginner-friendly". */
  label: string;
  action: TeachingAction | 'open' | 'answer' | 'fallback';
  conceptIndex: number;
  style: TeachingStyle;
  blocks: TeachingBlock[];
  /** Follow-ups the student can tap. */
  suggestions: string[];
  /** True for every response produced by the mock service. */
  simulated: boolean;
  at: string;
};

export type StudentTurn = { id: string; role: 'student'; text: string; kind: 'question' | 'action'; at: string };

export type Turn = TeacherTurn | StudentTurn;

export type CheckResult = { questionId: string; prompt: string; choice: number; correct: boolean };

export type SessionSummary = {
  topicsCovered: string[];
  concepts: string[];
  questionsAsked: string[];
  checks: { prompt: string; correct: boolean }[];
  nextSteps: string[];
  generatedBy: 'simulation' | 'ai';
};

export type TeachingSessionRecord = {
  id: string;
  lessonId: string;
  startedAt: string;
  endedAt?: string;
  style: TeachingStyle;
  turns: Turn[];
  checks: CheckResult[];
  conceptsCovered: number[];
  summary?: SessionSummary;
};

export type TeachingRequest = {
  lessonId: string;
  style: TeachingStyle;
  conceptIndex: number;
  intent: { type: 'action'; action: TeachingAction } | { type: 'question'; text: string };
  /** Question ids already used in checks, so the teacher does not repeat itself. */
  askedQuestionIds: string[];
};

export interface TeachingService {
  readonly name: string;
  readonly simulated: boolean;
  open(lessonId: string, style: TeachingStyle): Promise<TeacherTurn>;
  respond(request: TeachingRequest, options?: { signal?: AbortSignal }): Promise<TeacherTurn>;
  summarise(session: TeachingSessionRecord): Promise<SessionSummary>;
}

export const teachingStyles: { id: TeachingStyle; label: string; hint: string }[] = [
  { id: 'beginner', label: 'Beginner-friendly', hint: 'Plain language, one idea at a time' },
  { id: 'detailed', label: 'Detailed', hint: 'Full explanation with definitions' },
  { id: 'example', label: 'Example-based', hint: 'Start from a concrete case' },
  { id: 'exam', label: 'Exam-focused', hint: 'What Prelims and Mains ask' },
  { id: 'revision', label: 'Quick revision', hint: 'Key points only' },
];

export const teachingActions: { id: TeachingAction; label: string; icon: string }[] = [
  { id: 'explain', label: 'Explain this', icon: 'spark' },
  { id: 'simpler', label: 'Say it more simply', icon: 'feather' },
  { id: 'example', label: 'Give an example', icon: 'lightbulb' },
  { id: 'compare', label: 'Compare concepts', icon: 'columns' },
  { id: 'summarise', label: 'Summarise the topic', icon: 'list' },
  { id: 'ask', label: 'Ask me a question', icon: 'help' },
  { id: 'test', label: 'Test my understanding', icon: 'target' },
];
