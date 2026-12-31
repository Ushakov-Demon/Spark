import { kilograms, seconds, specificHeat, watts } from '../../core/units.js';
import { apply } from '../../domains/apply.js';
import { sig } from '../../explain/format.js';
import type { Locale } from '../../knowledge/i18n.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { bodyMassOf, CW, duration as D, reachedAt, sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_heater_efficiency = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[0]!;
  const t = reachedAt(s);
  const P = s.params.heater?.rating ?? 500;
  const m = bodyMassOf(s.result.initial);
  const dT = temp(s.result.final) - temp(s.result.initial);
  const Q = apply('thermal.heat-for-temperature-change', kilograms(m), specificHeat(CW), dT);
  const E = apply('thermal.energy-from-power', watts(P), seconds(t));
  const eta = apply('mechanics.efficiency', Q, E);
  const pct = (x: number, l: Locale) => `${sig(x * 100, 2, l)} %`;
  return {
    correct: eta > 0.97 ? 'all' : eta >= 0.5 ? 'most' : 'half',
    why: msg('heater-efficiency-answer-why'),
    say: both((l) => tl(l, 'heater-efficiency-answer-say', { eta: pct(eta, l) })),
    text: both((l) =>
      tl(l, 'heater-efficiency-answer-text', { t: D(t, l), P: sig(E / 1000, 3, l), m: sig(m * 1000, 3, l), dT: sig(dT, 3, l), Q: sig(Q / 1000, 3, l), eta: pct(eta, l) }),
    ),
  };
};
