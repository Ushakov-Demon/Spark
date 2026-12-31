import { apply } from '../../domains/apply.js';
import type { SystemState } from '../../core/state.js';
import { solubilityAt } from '../../domains/thermal/mixture.js';
import { sig } from '../../explain/format.js';
import type { Locale } from '../../knowledge/i18n.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { grams as g } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import { sampleOf } from '../../scenarios/thermal-lab.js';
import { SUBSTANCES } from '../../substances/catalog.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_grow_crystals = ({ steps }: PresetRun): PresetAnswer => {
  const g3 = (kg: number, l: Locale) => `${sig(kg * 1000, 3, l)} ${tl(l, 'unit-sym-g')}`;
  const first = steps[0]!;
  // How hot it was heated (the first step's target).
  const hotT = first.params.target ?? 60;
  const last = steps[steps.length - 1]!;
  const cuso4 = (st: SystemState) => {
    const b = sampleOf(st);
    const mix = 'mixture' in b.state ? b.state.mixture : undefined;
    return { water: mix ? mix.water : 0, ...(mix?.solutes.find((x) => x.component === 'copper-sulfate') ?? { mass: 0, crystals: 0 }) };
  };
  const s = (t: number) => solubilityAt('copper-sulfate', t);
  // The copper sulfate is poured in within the first step; before heating, at the start temperature, the
  // water holds what the solubility allows and the rest lies on the bottom.
  const water0 = apply('mechanics.density-mass', SUBSTANCES[first.params.substance].liquid.density.value, first.params.liters / 1000);
  const total = cuso4(last.result.final).mass;
  // (What lies undissolved: from all of it, g per 100 g of water, down to the solubility.)
  const start = { water: water0, crystals: water0 > 0 ? Math.max(0, apply('thermal.crystals-on-cooling', (total / water0) * 100, s(first.params.startTemp), water0)) : 0 };
  const hot = cuso4(first.result.final);
  const cold = cuso4(last.result.final);
  // Where the solution became saturated on the way down: crystals start to grow there.
  const t0 = [...Array(81).keys()].map((i) => 80 - i).find((t) => (s(t) / 100) * cold.water < cold.mass) ?? 20;
  const lost = start.water - cold.water;
  const correct = cold.crystals < 1e-4 ? 'none' : cold.crystals > cold.mass - 1e-4 ? 'all' : 'part';
  return {
    correct,
    why: msg('grow-crystals-answer-why'),
    say: both((l) => tl(l, 'grow-crystals-answer-say', { crystals: sig(cold.crystals * 1000, 3, l) })),
    text: both((l) =>
      tl(l, 'grow-crystals-answer-text-4', { value: sig(s(20), 3, l), crystals: g3(start.crystals, l), hotT: sig(hotT, 3, l), hotT2: sig(s(hotT), 3, l), t0: sig(t0, 2, l), mass: g3(cold.mass - cold.crystals, l), crystals2: g3(cold.crystals, l), value2: hot.crystals < 1e-4 ? tl(l, 'grow-crystals-answer-text') : tl(l, 'grow-crystals-answer-text-2', { crystals: g3(hot.crystals, l) }), lost: lost > 5e-4 ? tl(l, 'grow-crystals-answer-text-3', { lost: sig(lost * 1000, 2, l) }) : '' }),
    ),
  };
};
