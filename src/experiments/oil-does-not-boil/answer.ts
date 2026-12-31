import type { Locale } from '../../knowledge/i18n.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { celsius as C, sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_oil_does_not_boil = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[steps.length - 1]!;
  // (So much oil that the hob only makes up for what the pot loses: it stops short of smoking. It would still smoke
  // before it boiled: its smoke point lies below any boiling.)
  const stalled = s.status.kind === 'stalls';
  return {
    correct: s.status.kind === 'decomposes' || stalled ? 'smokes' : 'boils',
    why: msg('oil-does-not-boil-answer-why'),
    say: stalled ? msg('oil-does-not-boil-answer-say-stalls', { final: (l: Locale) => C(temp(s.result.final), l) }) : msg('oil-does-not-boil-answer-say'),
    text: both((l) =>
      tl(l, stalled ? 'oil-does-not-boil-answer-text-stalls' : 'oil-does-not-boil-answer-text', { final: C(temp(s.result.final), l) }),
    ),
  };
};
