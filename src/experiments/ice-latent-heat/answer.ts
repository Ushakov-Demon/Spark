import { COMPONENTS } from '../../components/index.js';
import { sig } from '../../explain/format.js';
import type { Locale } from '../../knowledge/i18n.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { blockOf, cupHeatGiven, CW, grams, K0, LF_KJ, readingsOf as of, sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { isThermalBody } from '../../domains/thermal/entities.js';
import { both, WATER } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_ice_latent_heat = ({ steps }: PresetRun): PresetAnswer => {
  // The last step: the ice in the water of a calorimeter that has warmed up with it.
  const s = steps[steps.length - 1]!;
  const ice = blockOf(s);
  const mw = (s.params.liters / 1000) * WATER;
  const t1 = temp(s.result.initial) - K0;
  const th = temp(s.result.final) - K0;
  const mi = ice?.mass ?? 0.02;
  const ti = ice ? ice.temperature - K0 : -1;
  const ci = COMPONENTS.water.phases.solid!.specificHeat!.value;
  const cup = cupHeatGiven(s);
  const warmIce = ci * mi * (0 - ti) + CW * mi * th;
  const naive = (CW * mw * (t1 - th) - warmIce) / mi;
  const full = (CW * mw * (t1 - th) + cup - warmIce) / mi;
  const table = LF_KJ * 1000;
  const correct = Math.abs(naive - table) / table < 0.05 ? 'table' : naive < table ? 'less' : 'more';
  const kJ = (j: number, l: Locale) => `${sig(j / 1000, 3, l)} ${tl(l, 'unit-sym-kJ-per-kg')}`;
  // Too little warm water for so much ice: some of it is still ice at the end, so the heat went to only part of it —
  // the balance would give a λ far too small.
  const piece = Object.values(s.result.final.entities).find((e) => isThermalBody(e) && e.id.startsWith('sample+'));
  const left = piece && isThermalBody(piece) ? (piece.state.solidFraction ?? 0) * piece.params.mass : 0;
  if (left > 1e-6) {
    return {
      correct: 'less',
      why: msg('ice-latent-heat-answer-why'),
      say: both((l) => tl(l, 'ice-latent-heat-answer-left-say', { left: grams(left, l) })),
      text: both((l) => tl(l, 'ice-latent-heat-answer-left-text', { left: grams(left, l), ice: grams(mi, l), th: sig(th, 2, l) })),
    };
  }
  return {
    correct,
    why: msg('ice-latent-heat-answer-why'),
    say: both((l) => (`λ ≈ ${kJ(naive, l)}!`)),
    text: both((l) =>
      tl(l, 'ice-latent-heat-answer-text-4', { t1: sig(t1, 3, l), th: sig(th, 3, l), CW: sig((CW * mw * (t1 - th)) / 1000, 3, l), warmIce: sig(warmIce / 1000, 2, l), naive: kJ(naive, l), table: kJ(table, l), cup: sig(cup / 1000, 2, l), full: kJ(full, l), value: correct === 'table' ? tl(l, 'answer-ice-latent-heat-text') : correct === 'less' ? tl(l, 'answer-ice-latent-heat-text-2') : tl(l, 'answer-ice-latent-heat-text-3') }),
    ),
  };
};
