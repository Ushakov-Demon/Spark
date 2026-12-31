import { COMPONENTS } from '../../components/index.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { CW, duration as D, ratio, goalTime } from '../../scenarios/answer-kit.js';
import { timeToGoal } from '../../scenarios/lab-debrief.js';
import { both } from '../../scenarios/preset-kit.js';
import type { Locale } from '../../knowledge/i18n.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_alcohol_vs_water = ({ steps, simulation }: PresetRun): PresetAnswer => {
  const s = steps[0]!;
  // (Infinity: so much liquid that the hob never brings it to the boil.)
  const t = goalTime(s);
  const tw = timeToGoal({ ...s.params, substance: 'water' }, simulation);
  const less = Math.round((1 - COMPONENTS.ethanol.phases.liquid!.specificHeat!.value / CW) * 100);
  const tb = COMPONENTS.ethanol.boiling!.point.value;
  const correct = t < tw * 0.95 ? 'alcohol' : tw < t * 0.95 ? 'water' : 'equal';
  const went = (x: number, l: Locale) => (Number.isFinite(x) ? tl(l, 'alcohol-vs-water-boiled-in', { t: D(x, l) }) : tl(l, 'alcohol-vs-water-never-boiled'));
  return {
    correct,
    why: msg('alcohol-vs-water-answer-why'),
    say: !Number.isFinite(t) && !Number.isFinite(tw) ? msg('alcohol-vs-water-answer-say-never') : correct === 'alcohol' ? msg('alcohol-vs-water-answer-say') : correct === 'water' ? msg('alcohol-vs-water-answer-say-water') : msg('alcohol-vs-water-answer-say-equal'),
    text: both((l) =>
      Number.isFinite(t) && Number.isFinite(tw)
        ? tl(l, 'alcohol-vs-water-answer-text', { t: D(t, l), tb: sig(tb, 3, l), tw: D(tw, l), tw2: ratio(tw, t, l), less: String(less) })
        : tl(l, 'alcohol-vs-water-answer-other', { alcohol: went(t, l), water: went(tw, l), tb: sig(tb, 3, l) }),
    ),
  };
};
