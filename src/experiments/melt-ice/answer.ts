import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { duration as D, LF_KJ, plateau } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_melt_ice = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[0]!;
  const p = plateau(s);
  return {
    ...(p > 60 ? { correct: 'stays' } : {}),
    why: msg('melt-ice-answer-why'),
    say: msg('melt-ice-answer-say'),
    text: both((l) =>
      tl(l, 'melt-ice-answer-text', { p: D(p, l), LF_KJ: sig(LF_KJ, 3, l) }),
    ),
  };
};
