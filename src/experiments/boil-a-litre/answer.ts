import { msg, t as tl } from '../../knowledge/messages.js';
import { celsius, duration as D, reachedAt } from '../../scenarios/answer-kit.js';
import { paperTime } from '../../scenarios/lab-debrief.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_boil_a_litre = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[0]!;
  const t = reachedAt(s);
  const paper = paperTime(s.params);
  // So much water that the hob only makes up for what the pot loses: it settles below boiling.
  if (s.status.kind === 'stalls') {
    const top = s.status.limit;
    return {
      correct: 'longer',
      why: msg('boil-a-litre-answer-why'),
      say: both((l) => tl(l, 'boil-a-litre-answer-stalls-say', { top: celsius(top, l) })),
      text: both((l) => tl(l, 'boil-a-litre-answer-stalls-text', { top: celsius(top, l), paper: paper ? D(paper, l) : '—' })),
    };
  }
  return {
    ...(paper !== undefined ? { correct: t > paper * 1.05 ? 'longer' : t < paper * 0.95 ? 'shorter' : 'paper' } : {}),
    why: msg('boil-a-litre-answer-why'),
    say: both((l) => tl(l, 'boil-a-litre-answer-say', { t: D(t, l) })),
    text: both((l) =>
      tl(l, 'boil-a-litre-answer-text-2', { t: D(t, l), paper: paper ? tl(l, 'boil-a-litre-answer-text', { paper: D(paper, l), t: String(Math.round((t / paper - 1) * 100)) }) : '' }),
    ),
  };
};
