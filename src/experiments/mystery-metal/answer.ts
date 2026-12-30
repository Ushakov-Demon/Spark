import { apply } from '../../domains/apply.js';
import { isThermalBody } from '../../domains/thermal/entities.js';
import { sig } from '../../explain/format.js';
import { tr, type Locale } from '../../knowledge/i18n.js';
import { form, t as tl } from '../../knowledge/messages.js';
import { grams as g, mL, readingsOf as of } from '../../scenarios/answer-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';
import { both } from '../../scenarios/preset-kit.js';
import { SUBSTANCES } from '../../substances/catalog.js';

/** From the run: the block's mass by the scales, its volume by the cylinder, the density — and the table's nearest. */
export const answer_mystery_metal = (run: PresetRun): PresetAnswer => {
  const m = of(run, 'mass');
  const v = of(run, 'volume');
  const dm = m.length >= 2 ? m[m.length - 1]!.record.value! - m[0]!.record.value! : 0;
  const dv = v.length >= 2 ? v[v.length - 1]!.record.value! - v[0]!.record.value! : 0;
  const rho = dv > 0 ? apply('mechanics.density', dm, dv) : 0;
  // Half a division of the cylinder on the volume: how far off the volume it gives may be.
  const halfDivision = (v[v.length - 1]?.record.inputs?.['division'] ?? 1e-6) / 2;
  // The nearest density among the solids on the shelf — what a look into the table gives.
  const solids = Object.values(SUBSTANCES).filter((x) => x.category === 'solid.metal' || x.category === 'solid.material');
  const nearest = solids.reduce((best, x) => (Math.abs(x.liquid.density.value - rho) < Math.abs(best.liquid.density.value - rho) ? x : best), solids[0]!);
  const real = Object.values(run.steps[run.steps.length - 1]!.result.final.entities).find((e) => isThermalBody(e) && e.id.startsWith('sample+'));
  const realId = real && isThermalBody(real) ? String(real.params.substance) : '';
  // Within half a division of the volume: what lies there cannot be told apart from what was measured.
  const within = dv > 0 ? solids.filter((x) => Math.abs(x.liquid.density.value - rho) <= (rho * halfDivision) / dv).map((x) => x.id as string) : [];
  const guess = within.includes(realId) ? realId : nearest.id;
  const twins = within.filter((id) => id !== guess);
  const sub = (id: string) => (id in SUBSTANCES ? SUBSTANCES[id as keyof typeof SUBSTANCES] : undefined);
  const name = (id: string, l: Locale) => sub(id)?.name[l] ?? id;
  const rhoOf = (id: string) => sub(id)?.liquid.density.value ?? 0;
  return {
    why: both((l) => tl(l, 'mystery-metal-answer-why', { of: tr(sub(realId) ? form(sub(realId)!.name, 'genitive') : nearest.name, l).toLowerCase(), rho: sig(rhoOf(realId) / 1000, 2, l) })),
    say: both((l) => tl(l, 'mystery-metal-answer-say', { realId: name(realId, l).toLowerCase() })),
    text: both((l) => {
      const main = tl(l, 'mystery-metal-answer-text', { dm: g(dm, l), dv: mL(dv, l), dv2: sig(dv * 1e6, 3, l), rho: sig(rho / 1000, 3, l), rho2: sig(rho, 3, l), guess: name(guess, l).toLowerCase(), guess2: sig(rhoOf(guess), 4, l), realId: name(realId, l).toLowerCase() });
      return twins.length ? `${main} ${tl(l, 'mystery-metal-answer-twin', { twin: name(twins[0]!, l).toLowerCase(), rho: sig(rhoOf(twins[0]!), 4, l) })}` : main;
    }),
    ...(dv > 0 && dm > 0 ? { correct: guess, ...(twins.length ? { alsoCorrect: twins } : {}) } : {}),
  };
};
