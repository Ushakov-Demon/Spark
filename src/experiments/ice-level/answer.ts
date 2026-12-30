import { apply } from '../../domains/apply.js';
import { COMPONENTS } from '../../components/index.js';
import { sig } from '../../explain/format.js';
import type { Locale } from '../../knowledge/i18n.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { mL, readingsOf } from '../../scenarios/answer-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';
import { both, WATER } from '../../scenarios/preset-kit.js';

/** Ice's density, kg/m³ (the component model's). */
const ICE = COMPONENTS.water.phases.solid!.density!.value;

/** From the run's three levels: the water alone, the cube afloat, the cube melted. */
export const answer_ice_level = (run: PresetRun): PresetAnswer => {
  // V₁ — water alone, V₂ — with the cube floating, V₃ — when it has melted.
  const v = readingsOf(run, 'volume').map((x) => x.record);
  const [w, a, b] = v.length >= 3 ? [v[0], v[1], v[v.length - 1]] : [undefined, v[0], v[v.length - 1]];
  const div = a?.inputs?.['division'] ?? 1e-6;
  const d = a && b ? b.value! - a.value! : 0;
  // The share of a floating cube under the water: ρ_ice / ρ_water.
  const under = Math.round(apply('mechanics.submerged-share', ICE, WATER) * 100);
  // What the cube pushed aside (by the marks), the mass of that water — the ice's own — and the room the ice takes.
  const shown = w && a ? a.value! - w.value! : 0;
  const iceMass = apply('mechanics.density-mass', WATER, shown);
  const iceVolume = apply('mechanics.density-volume', iceMass, ICE);
  // As exact as the marks it comes from (a cylinder read to its division): «≈ 10 г», not «9,97 г».
  const gr = (kg: number, l: Locale) => `≈ ${sig(kg * 1000, 2, l)} ${tl(l, 'unit-sym-g')}`;
  return {
    why: msg('ice-level-answer-why'),
    say: msg('ice-level-answer-say'),
    text: both((l) =>
      tl(l, 'ice-level-answer-text-6', { value: a ? mL(a.value!, l) : '—', value2: b ? mL(b.value!, l) : '—', value3: w ? tl(l, 'ice-level-answer-text', { value: mL(w.value!, l) }) : '', shown: shown
              ? tl(l, 'ice-level-answer-text-2', { shown: mL(shown, l), iceMass: gr(iceMass, l), iceVolume: mL(iceVolume, l), under: String(under) })
              : tl(l, 'ice-level-answer-text-3', { under: String(under) }), iceMass: shown ? tl(l, 'ice-level-answer-text-4', { iceMass: gr(iceMass, l), shown: mL(shown, l) }) : tl(l, 'ice-level-answer-text-5') }),
    ),
    ...(a && b ? { correct: d > div / 2 ? 'up' : d < -div / 2 ? 'down' : 'same' } : {}),
  };
};
