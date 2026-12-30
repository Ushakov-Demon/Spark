import { apply } from '../../domains/apply.js';
import { SCALES } from '../../equipment/scales.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { newtons as N, readingsOf as of } from '../../scenarios/answer-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';
import { both, WATER } from '../../scenarios/preset-kit.js';

/** Half a division of the dynamometer, N: how far off each of its readings may be. */
const HALF_DIVISION = SCALES.dynamometer.spec.resolution.value / 2;

/** From the run: the body in air, in fresh water and in salt water — the buoyant force each time. */
export const answer_archimedes_salt = (run: PresetRun): PresetAnswer => {
  const f = of(run, 'force');
  const air = f.find((r) => r.command['into'] === 'air')?.record;
  const inLiquid = f.filter((r) => r.command['into'] === 'liquid').map((r) => r.record);
  const [fresh, salty] = [inLiquid[0], inLiquid[inLiquid.length - 1]];
  const F1 = air && fresh ? apply('mechanics.buoyant-by-weighing', air.value!, fresh.value!) : 0;
  const F2 = air && salty ? apply('mechanics.buoyant-by-weighing', air.value!, salty.value!) : 0;
  const rho2 = salty?.inputs?.['rhoLiquid'] ?? WATER;
  return {
    why: msg('archimedes-salt-answer-why'),
    say: msg('archimedes-salt-answer-say'),
    text: both((l) =>
      tl(l, 'archimedes-salt-answer-text', { value: air ? N(air.value!, l) : '—', value2: fresh ? N(fresh.value!, l) : '—', F1: N(F1, l), rho2: sig(rho2, 4, l), WATER: sig(WATER, 3, l), value3: salty ? N(salty.value!, l) : '—', F2: N(F2, l) }),
    ),
    ...(air && fresh && salty ? { correct: F2 > F1 + HALF_DIVISION ? 'salt' : F1 > F2 + HALF_DIVISION ? 'fresh' : 'same' } : {}),
  };
};
