/**
 * The single place where the AI teaching provider is chosen.
 * To connect a real provider, implement `TeachingService` (calling a server route that holds
 * the API key) and export it here instead of the mock.
 */
import type { LessonWithContent } from '../types';
import { mockTeachingService, prepareMockLesson } from './mock-service';
import type { TeachingService } from './types';

export const teachingService: TeachingService = mockTeachingService;

/**
 * Gives the provider the lesson being taught. The mock answers from this content in the browser;
 * a real provider would look the lesson up on the server and can ignore it.
 */
export const prepareTeaching = (lesson: LessonWithContent) => prepareMockLesson(lesson);

export * from './types';
