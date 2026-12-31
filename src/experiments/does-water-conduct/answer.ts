import { msg, t as tl } from '../../knowledge/messages.js';
import { amps as A, current, ratio } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_does_water_conduct = ({ steps }: PresetRun): PresetAnswer => {
  const before = current(steps[0]!).amps;
  const after = current(steps[steps.length - 1]!).amps;
  return {
    correct: before >= 0.01 ? 'well' : before > 0 ? 'barely' : 'never',
    why: msg('does-water-conduct-answer-why'),
    say: msg('does-water-conduct-answer-say'),
    text: both((l) =>
      tl(l, 'does-water-conduct-answer-text-2', { before: A(before, l), after: A(after, l), after2: before > 1e-6 ? tl(l, 'does-water-conduct-answer-text', { after: ratio(after, before, l) }) : '' }),
    ),
  };
};
