import { msg, t as tl } from '../../knowledge/messages.js';
import { duration as D, reachedAt } from '../../scenarios/answer-kit.js';
import { timeToGoal } from '../../scenarios/lab-debrief.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_lid_or_not = ({ steps, simulation }: PresetRun): PresetAnswer => {
  // Both runs were made: compare them; otherwise the other one is run in the mind.
  const lidRun = steps.find((x) => x.params.lid);
  const openRun = steps.find((x) => !x.params.lid);
  const s = steps[0]!;
  const withLid = lidRun ? reachedAt(lidRun) : timeToGoal({ ...s.params, lid: true }, simulation);
  const without = openRun ? reachedAt(openRun) : timeToGoal({ ...s.params, lid: false }, simulation);
  return {
    correct: withLid < without * 0.97 ? 'lid' : without < withLid * 0.97 ? 'no-lid' : 'equal',
    why: msg('lid-or-not-answer-why'),
    say: msg('lid-or-not-answer-say'),
    text: both((l) =>
      tl(l, 'lid-or-not-answer-text-3', { withLid: D(withLid, l), without: D(without, l), value: D(Math.max(0, without - withLid), l), value2: s.params.lid ? tl(l, 'lid-or-not-answer-text') : tl(l, 'lid-or-not-answer-text-2') }),
    ),
  };
};
