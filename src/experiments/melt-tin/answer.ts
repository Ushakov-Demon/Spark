import { COMPONENTS } from '../../components/index.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { duration as D, plateau } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_melt_tin = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[0]!;
  const p = plateau(s);
  const tm = COMPONENTS.tin.melting!.point.value;
  const lf = COMPONENTS.tin.melting!.latentHeat!.value / 1000;
  return {
    ...(p > 30 ? { correct: 'stays' } : {}),
    why: msg('melt-tin-answer-why'),
    say: msg('melt-tin-answer-say'),
    text: both((l) =>
      tl(l, 'melt-tin-answer-text', { p: D(p, l), tm: sig(tm, 4, l), lf: sig(lf, 3, l) }),
    ),
  };
};
