'use client';
import { Icon } from '@/components/icons';
import type { TeachingBlock } from '@/lib/classes/teaching/types';
import { QuestionCard } from '../question-card';

/** Renders one teacher response as a teaching board — typographic, not a chat bubble. */
export function BoardBlocks({ blocks, answers, onCheck }: { blocks: TeachingBlock[]; answers: Record<string, number>; onCheck: (questionId: string, prompt: string, choice: number, correct: boolean) => void }) {
  let q = 0;
  return (
    <div className="space-y-4">
      {blocks.map((b, i) => {
        const style = { animationDelay: `${i * 120}ms` };
        switch (b.type) {
          case 'heading':
            return <h3 key={i} style={style} className="animate-fade-up font-display text-[21px] leading-snug tracking-[-.01em] text-ink md:text-[24px]">{b.text}</h3>;
          case 'text':
            return <p key={i} style={style} className="max-w-[68ch] animate-fade-up text-[15px] leading-[1.75] text-ink/85">{b.text}</p>;
          case 'points':
            return (
              <div key={i} style={style} className="animate-fade-up">
                {b.title && <div className="mb-2 text-[11.5px] font-semibold uppercase tracking-[.12em] text-subtle">{b.title}</div>}
                <ul className="space-y-2">
                  {b.items.map(it => <li key={it} className="flex max-w-[66ch] gap-3 text-[14.5px] leading-snug text-ink"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />{it}</li>)}
                </ul>
              </div>
            );
          case 'example':
            return (
              <div key={i} style={style} className="max-w-[68ch] animate-fade-up rounded-xl border-l-[3px] border-saffron bg-saffron-50/70 px-4 py-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.12em] text-saffron-600"><Icon name="lightbulb" size={13} /> Example</div>
                <p className="mt-1 text-[14px] leading-relaxed text-ink/85">{b.text}</p>
              </div>
            );
          case 'exam':
            return (
              <div key={i} style={style} className="max-w-[68ch] animate-fade-up rounded-xl border-l-[3px] border-brand bg-brand-50/70 px-4 py-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.12em] text-brand"><Icon name="target" size={13} /> Exam lens</div>
                <p className="mt-1 text-[14px] leading-relaxed text-ink/85">{b.text}</p>
              </div>
            );
          case 'table':
            return (
              <div key={i} style={style} className="animate-fade-up overflow-x-auto rounded-xl border border-line">
                <table className="w-full min-w-[480px] text-left text-[13px]">
                  <thead className="bg-canvas">
                    <tr><th className="w-[26%] px-4 py-2.5 font-semibold text-muted">Aspect</th>{b.comparison.columns.map(c => <th key={c} className="px-4 py-2.5 font-semibold text-ink">{c}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {b.comparison.rows.map(r => (
                      <tr key={r.aspect}><td className="px-4 py-2.5 font-semibold text-muted">{r.aspect}</td>{r.values.map(v => <td key={v} className="px-4 py-2.5 leading-snug text-ink/85">{v}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'check': {
            q += 1;
            const qq = b.question;
            return (
              <div key={i} style={style} className="animate-fade-up">
                <QuestionCard question={qq} number={blocks.filter(x => x.type === 'check').length > 1 ? q : undefined} chosen={answers[qq.id]}
                  onAnswer={(choice, ok) => onCheck(qq.id, qq.prompt, choice, ok)} />
              </div>
            );
          }
          case 'note':
            return (
              <p key={i} style={style} className="flex max-w-[68ch] animate-fade-up gap-2.5 rounded-xl border border-dashed border-line bg-canvas/60 px-4 py-3 text-[13.5px] leading-relaxed text-muted">
                <Icon name="info" size={16} className="mt-0.5 shrink-0 text-saffron-600" />{b.text}
              </p>
            );
        }
      })}
    </div>
  );
}
