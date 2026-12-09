'use client';
import { useState } from 'react';
import { Icon } from '@/components/icons';
import type { QuizQuestion } from '@/lib/classes/types';

const letters = ['A', 'B', 'C', 'D', 'E'];

/** A multiple-choice question that reveals the explanation once answered. */
export function QuestionCard({ question, number, chosen: controlled, onAnswer }: { question: QuizQuestion; number?: number; chosen?: number; onAnswer?: (choice: number, correct: boolean) => void }) {
  const [local, setLocal] = useState<number | undefined>(undefined);
  const chosen = controlled ?? local;
  const answered = chosen !== undefined;
  const correct = chosen === question.answer;

  const pick = (i: number) => {
    if (answered) return;
    setLocal(i);
    onAnswer?.(i, i === question.answer);
  };

  return (
    <fieldset className="rounded-2xl border border-line bg-white p-4 md:p-5">
      <legend className="sr-only">Question {number ?? ''}</legend>
      <div className="flex gap-3">
        {number !== undefined && <span className="mt-0.5 shrink-0 text-[12px] font-bold tabular-nums text-subtle">Q{number}</span>}
        <p className="text-[14.5px] font-semibold leading-snug text-ink">{question.prompt}</p>
      </div>
      <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
        {question.options.map((o, i) => {
          const isAnswer = i === question.answer;
          const isChosen = i === chosen;
          const state = !answered ? 'idle' : isAnswer ? 'right' : isChosen ? 'wrong' : 'dim';
          return (
            <button key={o} onClick={() => pick(i)} disabled={answered} aria-pressed={isChosen}
              className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-[13px] transition ${
                state === 'idle' ? 'border-line hover:border-brand-200 hover:bg-brand-50/40' :
                state === 'right' ? 'border-jade/40 bg-jade-50 text-ink' :
                state === 'wrong' ? 'border-rose/40 bg-rose-50 text-ink' : 'border-line text-subtle'}`}>
              <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold ${
                state === 'right' ? 'bg-jade text-white' : state === 'wrong' ? 'bg-rose text-white' : 'bg-canvas text-muted'}`}>
                {state === 'right' ? <Icon name="tick" size={13} strokeWidth={3} /> : state === 'wrong' ? <Icon name="close" size={12} strokeWidth={3} /> : letters[i]}
              </span>
              {o}
            </button>
          );
        })}
      </div>
      {answered && (
        <div role="status" className={`mt-3.5 animate-fade-in rounded-xl px-4 py-3 text-[13px] leading-relaxed ${correct ? 'bg-jade-50' : 'bg-canvas'}`}>
          <span className={`font-semibold ${correct ? 'text-jade' : 'text-rose'}`}>{correct ? 'Correct. ' : `Not quite — the answer is ${letters[question.answer]}. `}</span>
          <span className="text-ink/80">{question.explanation}</span>
        </div>
      )}
    </fieldset>
  );
}
