import { seconds, watts } from '../../core/units.js';
import { apply } from '../../domains/apply.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { bodyMassOf, CW, duration as D, reachedAt, sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_specific_heat_water = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[0]!;
  const t = reachedAt(s);
  const P = s.params.heater?.rating ?? 500;
  const m = bodyMassOf(s.result.initial);
  const dT = temp(s.result.final) - temp(s.result.initial);
  // The heater's energy E = P·t went into the water: c = E / (m·ΔT).
  const E = apply('thermal.energy-from-power', watts(P), seconds(t));
  const c = apply('thermal.specific-heat-from-heat', E, m, dT);
  const table = CW;
  const extra = Math.round((c / table - 1) * 100);
  return {
    correct: Math.abs(c - table) / table < 0.01 ? 'table' : c > table ? 'more' : 'less',
    why: msg('specific-heat-water-answer-why'),
    say: both((l) => tl(l, 'specific-heat-water-answer-say', { c: sig(c, 3, l) })),
    text: both((l) =>
      tl(l, 'specific-heat-water-answer-text', { t: D(t, l), P: sig(E / 1000, 3, l), m: sig(m * 1000, 3, l), dT: sig(dT, 3, l), c: sig(c, 3, l), extra: String(extra), table: sig(table, 4, l) }),
    ),
  };
};
