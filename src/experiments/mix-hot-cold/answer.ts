import { msg, t as tl } from '../../knowledge/messages.js';
import { celsius as C, duration as D, mixedAt, reachedAt, sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_mix_hot_cold = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[0]!;
  const ideal = mixedAt(s);
  const real = temp(s.result.final);
  const t = reachedAt(s);
  return {
    why: msg('mix-hot-cold-answer-why'),
    say: both((l) => tl(l, 'mix-hot-cold-answer-say', { real: C(real, l) })),
    text: both((l) =>
      tl(l, 'mix-hot-cold-answer-text', { ideal: C(ideal, l), t: D(t, l), real: C(real, l) }),
    ),
    correct: real < ideal - 0.5 ? 'less' : real > ideal + 0.5 ? 'more' : 'fifty',
  };
};
