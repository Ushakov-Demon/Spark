import { kilograms, specificHeat } from '../../core/units.js';
import { apply } from '../../domains/apply.js';
import { COMPONENTS } from '../../components/index.js';
import { sig } from '../../explain/format.js';
import type { Locale } from '../../knowledge/i18n.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { blockOf, cupHeatGiven, CW, K0, sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { both, WATER } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_specific_heat_metal = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[0]!;
  const block = blockOf(s);
  const mw = apply('mechanics.density-mass', WATER, s.params.liters / 1000);
  const t1 = s.params.startTemp;
  const th = temp(s.result.final) - K0;
  const mb = block?.mass ?? 0.1;
  const tb = block ? block.temperature - K0 : 100;
  const cup = -cupHeatGiven(s);
  // The heat balance with the water alone, and with what the calorimeter took too.
  const naive = apply('thermal.specific-heat-by-balance', CW, mw, t1, mb, tb, th);
  const water = apply('thermal.heat-for-temperature-change', kilograms(mw), specificHeat(CW), th - t1);
  const full = apply('thermal.specific-heat-from-heat', water + cup, mb, tb - th);
  const table = block ? (COMPONENTS[block.substance as keyof typeof COMPONENTS]?.phases.solid?.specificHeat?.value ?? 0) : 0;
  const correct = Math.abs(naive - table) / table < 0.05 ? 'table' : naive < table ? 'less' : 'more';
  const J = (x: number, l: Locale) => `${sig(x, 3, l)} ${tl(l, 'specific-heat-metal-answer-j')}`;
  return {
    correct,
    why: msg('specific-heat-metal-answer-why'),
    say: both((l) => `c ≈ ${J(naive, l)}!`),
    text: both((l) =>
      tl(l, 'specific-heat-metal-answer-text', { t1: sig(t1, 3, l), th: sig(th, 3, l), CW: sig(water / 1000, 3, l), tb: sig(tb, 3, l), naive: J(naive, l), table: J(table, l), cup: sig(cup / 1000, 2, l), full: J(full, l), value: correct === 'table' ? tl(l, 'answer-ice-latent-heat-text') : correct === 'less' ? tl(l, 'answer-ice-latent-heat-text-2') : tl(l, 'answer-ice-latent-heat-text-3') }),
    ),
  };
};
