import { msg, t as tl } from '../../knowledge/messages.js';
import { quantity as Q } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import { sampleOf } from '../../scenarios/thermal-lab.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_sea_salt = ({ steps }: PresetRun): PresetAnswer => {
  const mix = sampleOf(steps[steps.length - 1]!.result.final).state.mixture;
  const salt = mix?.salt ?? 0;
  const crystals = mix?.crystals ?? 0;
  return {
    correct: salt > 0 && crystals / salt > 0.95 ? 'all' : crystals > 0 ? 'some' : 'none',
    why: msg('sea-salt-answer-why'),
    say: msg('sea-salt-answer-say'),
    text: both((l) =>
      tl(l, 'sea-salt-answer-text', { salt: Q(salt, 'kg', l), crystals: Q(crystals, 'kg', l) }),
    ),
  };
};
