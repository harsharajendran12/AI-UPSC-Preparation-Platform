/**
 * Deterministic mock teaching service.
 *
 * Every response is assembled from the lesson's prepared content — nothing is generated,
 * randomised or invented. When a question cannot be matched to prepared material, the
 * teacher says so plainly instead of guessing.
 */
import { getLessonContext } from '../meta';
import type { LessonWithContent, LessonContent, LessonSegment } from '../types';
import type { SessionSummary, TeacherTurn, TeachingAction, TeachingBlock, TeachingRequest, TeachingService, TeachingSessionRecord, TeachingStyle } from './types';
import { teachingStyles } from './types';

const styleLabel = (s: TeachingStyle) => teachingStyles.find(x => x.id === s)!.label;

let counter = 0;
const turnId = () => `t-${Date.now().toString(36)}-${(counter++).toString(36)}`;

/** Simulated "thinking" time, proportional to response length so it feels natural. */
function delay(blocks: TeachingBlock[], signal?: AbortSignal) {
  const size = JSON.stringify(blocks).length;
  const ms = Math.min(1400, 450 + size / 6);
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => { clearTimeout(timer); reject(new DOMException('Aborted', 'AbortError')); });
  });
}

/** Lesson text reaches the browser only for the lesson being taught; the teaching room hands it over here. */
const prepared = new Map<string, LessonWithContent>();
export function prepareMockLesson(lesson: LessonWithContent) { prepared.set(lesson.id, lesson); }

function requireContent(lessonId: string): { lesson: LessonWithContent; content: LessonContent } {
  const lesson = prepared.get(lessonId);
  if (!lesson) throw new Error(`No teaching content prepared for lesson "${lessonId}"`);
  return { lesson, content: lesson.content };
}

function explainBlocks(seg: LessonSegment, content: LessonContent, style: TeachingStyle): TeachingBlock[] {
  const heading: TeachingBlock = { type: 'heading', text: seg.title };
  switch (style) {
    case 'beginner':
      return [heading, { type: 'text', text: seg.simple }, { type: 'points', title: 'The key ideas', items: seg.points.slice(0, 3) }];
    case 'detailed': {
      const defs = content.notes.definitions.slice(0, 2).map(d => `${d.term} — ${d.meaning}`);
      return [heading, { type: 'text', text: seg.narration }, { type: 'points', title: 'In detail', items: seg.points }, ...(defs.length ? [{ type: 'points', title: 'Terms to know', items: defs } as TeachingBlock] : [])];
    }
    case 'example':
      return [heading, { type: 'example', text: seg.example }, { type: 'text', text: seg.narration }];
    case 'exam':
      return [heading, { type: 'points', title: 'What you must know', items: seg.points }, { type: 'exam', text: seg.exam }];
    case 'revision':
      return [heading, { type: 'points', items: seg.points }];
  }
}

function pickQuestions(content: LessonContent, asked: string[], count: number) {
  const fresh = content.quiz.filter(q => !asked.includes(q.id));
  const pool = fresh.length >= count ? fresh : [...fresh, ...content.quiz.filter(q => asked.includes(q.id))];
  return pool.slice(0, count);
}

function suggestionsFor(content: LessonContent, conceptIndex: number, exclude: string[] = []) {
  const next = content.segments[conceptIndex + 1];
  const faqs = content.faqs.map(f => f.question).filter(q => !exclude.includes(q));
  return [...faqs.slice(0, 2), ...(next ? [`Move on to: ${next.title}`] : ['Summarise the whole topic'])];
}

function buildAction(action: TeachingAction, lesson: LessonWithContent, content: LessonContent, req: TeachingRequest): Pick<TeacherTurn, 'label' | 'blocks'> {
  const seg = content.segments[req.conceptIndex] ?? content.segments[0];
  switch (action) {
    case 'explain':
      return { label: `Explaining · ${styleLabel(req.style)}`, blocks: explainBlocks(seg, content, req.style) };
    case 'simpler':
      return { label: 'In simpler words', blocks: [{ type: 'heading', text: seg.title }, { type: 'text', text: seg.simple }, { type: 'example', text: seg.example }] };
    case 'example':
      return { label: 'An example', blocks: [{ type: 'heading', text: seg.title }, { type: 'example', text: seg.example }, { type: 'text', text: 'Notice how the example connects back to the idea: ' + seg.points[0].toLowerCase() + '.' }] };
    case 'compare':
      return { label: 'Comparing concepts', blocks: [{ type: 'heading', text: content.compare.title }, { type: 'table', comparison: content.compare }, { type: 'exam', text: 'Comparison tables like this are a quick way to structure a Mains answer that asks you to "distinguish" or "compare".' }] };
    case 'summarise':
      return { label: 'Topic summary', blocks: [{ type: 'heading', text: `Summary · ${lesson.title}` }, { type: 'text', text: content.summary.recap }, { type: 'points', title: 'Main ideas', items: content.summary.mainIdeas }, { type: 'points', title: 'Facts to remember', items: content.summary.facts }] };
    case 'ask': {
      const [q] = pickQuestions(content, req.askedQuestionIds, 1);
      return { label: 'A question for you', blocks: [{ type: 'text', text: 'Let’s see how this is settling. Take your time.' }, { type: 'check', question: q }] };
    }
    case 'test': {
      const qs = pickQuestions(content, req.askedQuestionIds, 3);
      return { label: 'Understanding check', blocks: [{ type: 'text', text: `Three quick questions on ${lesson.title.toLowerCase()}. Answer each to see the explanation.` }, ...qs.map(q => ({ type: 'check', question: q }) as TeachingBlock)] };
    }
  }
}

/** Map free-text questions to prepared material, deterministically. */
function interpretQuestion(text: string, content: LessonContent): { kind: 'faq'; index: number } | { kind: 'action'; action: TeachingAction } | { kind: 'segment'; index: number } | { kind: 'none' } {
  const q = text.toLowerCase();
  const faq = content.faqs.findIndex(f => f.question.toLowerCase() === q || f.keywords.some(k => q.includes(k)));
  if (faq >= 0) return { kind: 'faq', index: faq };
  if (/\b(simpl|easier|easy|plain)/.test(q)) return { kind: 'action', action: 'simpler' };
  if (/\bexample|instance|illustrat/.test(q)) return { kind: 'action', action: 'example' };
  if (/\bcompar|differen|\bvs\b|versus|distinguish/.test(q)) return { kind: 'action', action: 'compare' };
  if (/summar|recap|overview/.test(q)) return { kind: 'action', action: 'summarise' };
  if (/test me|quiz|check my|test my/.test(q)) return { kind: 'action', action: 'test' };
  if (/ask me|question for me/.test(q)) return { kind: 'action', action: 'ask' };

  // Score segments by shared meaningful words.
  const stop = new Set(['the', 'what', 'how', 'why', 'is', 'are', 'a', 'an', 'of', 'in', 'to', 'and', 'does', 'do', 'can', 'it', 'this', 'that', 'me', 'about', 'explain', 'tell', 'on', 'for', 'with', 'was', 'were']);
  const terms = q.split(/[^a-z0-9]+/).filter(w => w.length > 2 && !stop.has(w));
  let best = -1, bestScore = 0;
  content.segments.forEach((s, i) => {
    const hay = `${s.title} ${s.points.join(' ')} ${s.narration}`.toLowerCase();
    const score = terms.filter(t => hay.includes(t)).length;
    if (score > bestScore) { best = i; bestScore = score; }
  });
  if (best >= 0 && bestScore >= Math.min(2, terms.length)) return { kind: 'segment', index: best };
  return { kind: 'none' };
}

export const mockTeachingService: TeachingService = {
  name: 'Simulated teacher',
  simulated: true,

  async open(lessonId, style) {
    const { lesson, content } = requireContent(lessonId);
    const { subject, topic } = getLessonContext(lesson);
    const blocks: TeachingBlock[] = [
      { type: 'heading', text: `Welcome — let’s learn ${lesson.title.replace(/^The /, 'the ')}` },
      { type: 'text', text: `We’re in ${subject.name}, on the topic “${topic.title}”. I’ll take you through ${content.segments.length} ideas, one at a time. Stop me whenever you want a simpler explanation, an example or a quick question.` },
      { type: 'points', title: 'Today’s plan', items: content.segments.map(s => s.title) },
    ];
    await delay(blocks);
    return { id: turnId(), role: 'teacher', label: 'Session plan', action: 'open', conceptIndex: 0, style, blocks, suggestions: [`Start with: ${content.segments[0].title}`, ...content.faqs.slice(0, 2).map(f => f.question)], simulated: true, at: new Date().toISOString() };
  },

  async respond(req, options) {
    const { lesson, content } = requireContent(req.lessonId);
    let action: TeacherTurn['action'];
    let label: string;
    let blocks: TeachingBlock[];
    let conceptIndex = req.conceptIndex;

    if (req.intent.type === 'action') {
      action = req.intent.action;
      ({ label, blocks } = buildAction(req.intent.action, lesson, content, req));
    } else {
      const match = interpretQuestion(req.intent.text, content);
      if (match.kind === 'faq') {
        const f = content.faqs[match.index];
        action = 'answer';
        label = 'Answering your question';
        blocks = [{ type: 'heading', text: f.question }, { type: 'text', text: f.answer }];
      } else if (match.kind === 'action') {
        action = match.action;
        ({ label, blocks } = buildAction(match.action, lesson, content, req));
      } else if (match.kind === 'segment') {
        action = 'answer';
        conceptIndex = match.index;
        label = 'From the lesson';
        blocks = explainBlocks(content.segments[match.index], content, req.style);
      } else {
        action = 'fallback';
        label = 'Outside the prepared material';
        blocks = [
          { type: 'note', text: 'In this preview I can only answer from the prepared material for this lesson, so I won’t guess. A connected AI teacher will be able to take open questions.' },
          { type: 'points', title: 'Questions I can answer now', items: content.faqs.map(f => f.question) },
        ];
      }
    }

    await delay(blocks, options?.signal);
    return { id: turnId(), role: 'teacher', label, action, conceptIndex, style: req.style, blocks, suggestions: suggestionsFor(content, conceptIndex), simulated: true, at: new Date().toISOString() };
  },

  async summarise(session: TeachingSessionRecord): Promise<SessionSummary> {
    const { lesson, content } = requireContent(session.lessonId);
    const { topic } = getLessonContext(lesson);
    const covered = [...new Set(session.conceptsCovered)].sort((a, b) => a - b).map(i => content.segments[i]).filter(Boolean);
    const remaining = content.segments.filter((_, i) => !session.conceptsCovered.includes(i));
    const wrong = session.checks.filter(c => !c.correct);
    const nextSteps = [
      ...(remaining.length ? [`Continue with “${remaining[0].title}” — ${remaining.length} idea${remaining.length > 1 ? 's' : ''} not yet covered.`] : ['You covered every idea in this lesson — try the full understanding check.']),
      ...(wrong.length ? [`Revisit the question${wrong.length > 1 ? 's' : ''} you missed: ${wrong.map(w => { const p = w.prompt.replace(/[:?.\s]+$/, ''); return `“${p.length > 70 ? p.slice(0, 70) + '…' : p}”`; }).join('; ')}.`] : []),
      ...(session.checks.length === 0 ? ['Test yourself with a few questions before moving on.'] : []),
      'Return to the prepared lesson to review the notes and key points.',
    ];
    await delay([]);
    return {
      topicsCovered: [topic.title],
      concepts: covered.map(s => s.title),
      questionsAsked: session.turns.filter(t => t.role === 'student' && t.kind === 'question').map(t => (t as { text: string }).text),
      checks: session.checks.map(c => ({ prompt: c.prompt, correct: c.correct })),
      nextSteps,
      generatedBy: 'simulation',
    };
  },
};
