import { msg, t as tl } from '../../knowledge/messages.js';
import { celsius as C, sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_oil_does_not_boil = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[steps.length - 1]!;
  return {
    correct: s.status.kind === 'decomposes' ? 'smokes' : 'boils',
    why: msg('oil-does-not-boil-answer-why'),
    say: msg('oil-does-not-boil-answer-say'),
    text: both((l) =>
      tl(l, 'oil-does-not-boil-answer-text', { final: C(temp(s.result.final), l) }),
    ),
  };
};
