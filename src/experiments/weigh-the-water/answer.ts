import type { SystemState } from '../../core/state.js';
import type { Locale } from '../../knowledge/i18n.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { both } from '../../scenarios/preset-kit.js';
import { sampleOf } from '../../scenarios/thermal-lab.js';
import { formatReading, weigh } from '../../scenarios/weighing.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_weigh_the_water = ({ steps }: PresetRun): PresetAnswer => {
  // What the kitchen scales show at the start, after freezing and after boiling.
  const [freeze, boil] = [steps[0]!, steps[1] ?? steps[0]!];
  const at = (st: SystemState) => weigh(st, 'kitchen-scale');
  const [a, b, c] = [at(freeze.result.initial), at(freeze.result.final), at(boil.result.final)];
  const g = (kg: number | null, l: Locale) => formatReading('kitchen-scale', kg, l);
  const dFreeze = (a.reading ?? 0) - (b.reading ?? 0);
  const dBoil = (b.reading ?? 0) - (c.reading ?? 0);
  // Without the water that evaporated while it cooled, did freezing change the mass?
  const toAir = (st: SystemState) => (sampleOf(st).state.evaporated ?? 0) + (sampleOf(st).state.boiledOff ?? 0);
  const change = b.exact.total - a.exact.total + (toAir(freeze.result.final) - toAir(freeze.result.initial));
  return {
    correct: change > 1e-6 ? 'heavier' : change < -1e-6 ? 'lighter' : 'same',
    why: msg('weigh-the-water-answer-why'),
    say: msg('weigh-the-water-answer-say'),
    text: both((l) =>
      tl(l, 'weigh-the-water-answer-text-2', { reading: g(a.reading, l), reading2: g(b.reading, l), reading3: g(c.reading, l), dBoil: g(dBoil, l), dFreeze: dFreeze > 0 ? tl(l, 'weigh-the-water-answer-text', { dFreeze: g(dFreeze, l) }) : '' }),
    ),
  };
};
