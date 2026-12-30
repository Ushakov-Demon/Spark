import { apply } from '../../domains/apply.js';
import { G } from '../../domains/mechanics/constants.js';
import { sig } from '../../explain/format.js';
import type { Locale } from '../../knowledge/i18n.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { grams as g, mL, readingsOf as of } from '../../scenarios/answer-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';
import { both, stepLine, STEPS_END, WATER } from '../../scenarios/preset-kit.js';

/** From the run's three weighings and levels: the test tube's mean density each time against the water's. */
export const answer_floating_conditions = (run: PresetRun): PresetAnswer => {
  // Three runs: m₁ (cylinder with water), the tube in, m₂ — so its mass; its volume from the level in run 1 (it lay on the bottom, all under water).
  const m = of(run, 'mass').map((x) => x.record.value ?? 0);
  const v = of(run, 'volume').map((x) => x.record);
  const masses = [0, 1, 2].map((k) => (m[2 * k + 1] ?? 0) - (m[2 * k] ?? 0));
  const div = v[1]?.inputs?.['division'] ?? 1e-6;
  const vol = v.length >= 2 ? v[1]!.value! - v[0]!.value! : 0;
  const rho = masses.map((x) => (vol > 0 ? apply('mechanics.density', x, vol) : 0));
  // Within what the cylinder tells (half a division of its volume) — the density of water; above it, it sinks; below, it comes up.
  const err = WATER * (div / 2 / Math.max(vol, div));
  const kind = (r: number) => (r > WATER + err ? 'sinks' : r < WATER - err ? 'up' : 'inside');
  const kinds = rho.map(kind);
  // The two forces on the tube all under water: its weight, and the water's push on its whole volume (the floating condition).
  const weights = masses.map((x) => apply('mechanics.weight', x, G));
  const push = vol > 0 ? apply('mechanics.buoyant-force', WATER, G, vol) : 0;
  const fits = kinds[0] === 'sinks' && kinds[1] === 'inside' && kinds[2] === 'up';
  const gcm = (r: number, l: Locale) => `${sig(r / 1000, 3, l)} ${tl(l, 'unit-sym-g-per-cm3')}`;
  const word = { sinks: msg('floating-conditions-word-sinks'), inside: msg('floating-conditions-word-inside'), up: msg('floating-conditions-word-up') } as const;
  // Worked out, not read off a dynamometer: to three figures, so that the two forces show apart.
  const newtons = (n: number, l: Locale) => `${sig(n, 3, l)} ${tl(l, 'unit-sym-N')}`;
  const cmp = { sinks: '>', inside: '≈', up: '<' } as const;
  return {
    why: msg('floating-conditions-answer-why'),
    say: msg('floating-conditions-answer-say'),
    text: both((l) => {
      const runs = [0, 1, 2].map((k) => `${tl(l, 'floating-conditions-answer-runs', { k: String(k + 1), masses: g(masses[k]!, l), rho: gcm(rho[k]!, l), cmp: cmp[kinds[k]!], P: newtons(weights[k]!, l), FA: newtons(push, l), word: word[kinds[k]!][l] })}`).map(stepLine).join(';') + STEPS_END;
      return tl(l, 'floating-conditions-answer-text', { vol: mL(vol, l), runs });
    }),
    ...(m.length >= 6 && vol > 0 ? { correct: fits ? 'density' : kinds[0] === 'sinks' ? 'mass' : 'volume' } : {}),
  };
};
