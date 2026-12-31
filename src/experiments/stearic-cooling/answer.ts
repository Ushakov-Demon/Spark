import { COMPONENTS } from '../../components/index.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { duration as D, plateau } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_stearic_cooling = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[steps.length - 1]!;
  const p = plateau(s);
  const tm = COMPONENTS['stearic-acid'].melting!.point.value;
  return {
    ...(p > 30 ? { correct: 'stays' } : {}),
    why: msg('stearic-cooling-answer-why'),
    say: msg('stearic-cooling-answer-say'),
    text: both((l) =>
      tl(l, 'stearic-cooling-answer-text', { p: D(p, l), tm: sig(tm, 3, l) }),
    ),
  };
};
