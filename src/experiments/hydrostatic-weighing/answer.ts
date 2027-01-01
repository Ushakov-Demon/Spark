import { apply } from '../../domains/apply.js';
import { G } from '../../domains/mechanics/constants.js';
import { sig } from '../../explain/format.js';
import type { Locale } from '../../knowledge/i18n.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { forceStep, newtons, readingsOf as of } from '../../scenarios/answer-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';
import { both, WATER } from '../../scenarios/preset-kit.js';
import { SUBSTANCES } from '../../substances/catalog.js';

/** From the run's two readings, in air and under water: the buoyant force, the body's volume and mass, its density — and the table's nearest. */
export const answer_hydrostatic_weighing = (run: PresetRun): PresetAnswer => {
  const f = of(run, 'force');
  const air = f.find((r) => r.command['into'] === 'air')?.record;
  const wet = [...f].reverse().find((r) => r.command['into'] === 'liquid')?.record;
  // Half a division of the instrument, N: how far off each of its readings may be.
  const step = forceStep([air, wet]);
  const HALF_DIVISION = step / 2;
  const N = (x: number, l: Locale) => newtons(x, l, step);
  const P = air?.value ?? 0;
  const P2 = wet?.value ?? 0;
  const Fa = apply('mechanics.buoyant-by-weighing', P, P2);
  const rhoL = wet?.inputs?.['rhoLiquid'] ?? WATER;
  const gg = air?.inputs?.['g'] ?? G;
  const rho = Fa > 0 ? apply('mechanics.density-by-weighing', P, P2, rhoL) : 0;
  const V = Fa > 0 ? apply('mechanics.buoyant-volume', Fa, rhoL, gg) : 0;
  const m = apply('mechanics.weight-mass', P, gg);
  const solids = Object.values(SUBSTANCES).filter((x) => x.category === 'solid.metal' || x.category === 'solid.material');
  const nearest = solids.reduce((best, x) => (Math.abs(x.liquid.density.value - rho) < Math.abs(best.liquid.density.value - rho) ? x : best), solids[0]!);
  const name = (l: Locale) => nearest.name[l].toLowerCase();
  // How far off the density may be: the shares of half a division in F_A and in P, added.
  const err = Fa > 0 ? (HALF_DIVISION / Fa + HALF_DIVISION / P) * 100 : 0;
  return {
    ...(Fa > 0 ? { correct: nearest.id } : {}),
    why: msg('hydrostatic-weighing-answer-why'),
    say: both((l) => tl(l, 'hydrostatic-weighing-answer-say', { l: name(l) })),
    text: both((l) =>
      tl(l, 'hydrostatic-weighing-answer-text', { P: N(P, l), P2: N(P2, l), Fa: N(Fa, l), Fa2: sig(V * 1e6, 3, l), P3: sig(m * 1000, 3, l), rho: sig(rho, 3, l), l: name(l), density: sig(nearest.liquid.density.value, 4, l), err: sig(err, 2, l) }),
    ),
  };
};
