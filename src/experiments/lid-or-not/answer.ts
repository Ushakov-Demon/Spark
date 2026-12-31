import { msg, t as tl } from '../../knowledge/messages.js';
import { duration as D, goalTime } from '../../scenarios/answer-kit.js';
import { timeToGoal } from '../../scenarios/lab-debrief.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_lid_or_not = ({ steps, simulation }: PresetRun): PresetAnswer => {
  // Both runs were made: compare them; otherwise the other one is run in the mind.
  const lidRun = steps.find((x) => x.params.lid);
  const openRun = steps.find((x) => !x.params.lid);
  const s = steps[0]!;
  const withLid = lidRun ? goalTime(lidRun) : timeToGoal({ ...s.params, lid: true }, simulation);
  const without = openRun ? goalTime(openRun) : timeToGoal({ ...s.params, lid: false }, simulation);
  // (Infinity: so much water the hob never brings it to the boil that way.)
  const correct = withLid < without * 0.97 ? 'lid' : without < withLid * 0.97 ? 'no-lid' : 'equal';
  return {
    correct,
    why: msg('lid-or-not-answer-why'),
    say: !Number.isFinite(withLid) && !Number.isFinite(without) ? msg('lid-or-not-answer-say-never') : correct === 'lid' ? msg('lid-or-not-answer-say') : correct === 'no-lid' ? msg('lid-or-not-answer-say-no-lid') : msg('lid-or-not-answer-say-equal'),
    text: both((l) => {
      // Boiled sooner with the lid, both times on record: the usual story. Otherwise each side as it went, and why.
      if (correct === 'lid' && Number.isFinite(without))
        return tl(l, 'lid-or-not-answer-text-3', { withLid: D(withLid, l), without: D(without, l), value: D(Math.max(0, without - withLid), l), value2: s.params.lid ? tl(l, 'lid-or-not-answer-text') : tl(l, 'lid-or-not-answer-text-2') });
      const went = (t: number) => (Number.isFinite(t) ? tl(l, 'lid-or-not-boiled-in', { t: D(t, l) }) : tl(l, 'lid-or-not-never-boiled'));
      return tl(l, 'lid-or-not-answer-other', { withLid: went(withLid), without: went(without), why: tl(l, correct === 'no-lid' ? 'lid-or-not-why-no-lid' : correct === 'equal' ? 'lid-or-not-why-equal' : 'lid-or-not-why-never') });
    }),
  };
};
