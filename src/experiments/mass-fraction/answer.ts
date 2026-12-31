import { apply } from '../../domains/apply.js';
import { solubilityAt } from '../../domains/thermal/mixture.js';
import { sig } from '../../explain/format.js';
import type { Locale } from '../../knowledge/i18n.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { celsius as C, grams as g, readingsOf as of } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import { SUBSTANCES } from '../../substances/catalog.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_mass_fraction = (run: PresetRun): PresetAnswer => {
  const m = of(run, 'mass');
  const salt = m.length >= 2 ? m[m.length - 1]!.record.value! - m[0]!.record.value! : 0;
  // The water poured in; of the salt, as much as 20 °C water dissolves (all of it here: 5 g against ≈ 16 g).
  const p = run.steps[0]!.params;
  const water = apply('mechanics.density-mass', SUBSTANCES[p.substance].liquid.density.value, p.liters / 1000);
  const dissolved = Math.min(salt, (solubilityAt('sodium-chloride', p.startTemp) / 100) * water);
  const w = water + dissolved > 0 ? apply('thermal.mass-fraction', dissolved, water + dissolved) * 100 : 0;
  const options = [5, 10, 100 / 9, 50];
  const nearest = options.reduce((best, x) => (Math.abs(x - w) < Math.abs(best - w) ? x : best), options[0]!);
  const pct = (x: number, l: Locale) => `${sig(x, 3, l)} %`;
  return {
    why: msg('mass-fraction-answer-why'),
    say: both((l) => tl(l, 'mass-fraction-answer-say', { w: pct(w, l) })),
    text: both((l) =>
      tl(l, 'mass-fraction-answer-text', { salt: g(salt, l), water: g(water, l), dissolved: g(dissolved, l), water2: g(water + dissolved, l), w: pct(w, l), dissolved2: pct(water > 0 ? apply('thermal.mass-fraction', dissolved, water) * 100 : 0, l) }),
    ),
    ...(salt > 0 && dissolved > 0 ? { correct: nearest === 100 / 9 ? '11' : String(nearest) } : {}),
  };
};
