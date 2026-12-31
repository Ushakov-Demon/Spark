import { COMPONENTS } from '../../components/index.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { CW, duration as D, ratio, reachedAt } from '../../scenarios/answer-kit.js';
import { timeToGoal } from '../../scenarios/lab-debrief.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_alcohol_vs_water = ({ steps, simulation }: PresetRun): PresetAnswer => {
  const s = steps[0]!;
  const t = reachedAt(s);
  const tw = timeToGoal({ ...s.params, substance: 'water' }, simulation);
  const less = Math.round((1 - COMPONENTS.ethanol.phases.liquid!.specificHeat!.value / CW) * 100);
  const tb = COMPONENTS.ethanol.boiling!.point.value;
  return {
    correct: t < tw * 0.95 ? 'alcohol' : tw < t * 0.95 ? 'water' : 'equal',
    why: msg('alcohol-vs-water-answer-why'),
    say: msg('alcohol-vs-water-answer-say'),
    text: both((l) =>
      tl(l, 'alcohol-vs-water-answer-text', { t: D(t, l), tb: sig(tb, 3, l), tw: D(tw, l), tw2: ratio(tw, t, l), less: String(less) }),
    ),
  };
};
