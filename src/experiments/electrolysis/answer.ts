import { apply } from '../../domains/apply.js';
import type { SystemState } from '../../core/state.js';
import { isSupply } from '../../domains/electrical/entities.js';
import { GAS_CONSTANT } from '../../domains/electrical/gases.js';
import { STANDARD_ATMOSPHERE } from '../../domains/mechanics/constants.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { current, duration as D, quantity as Q, sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_electrolysis = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[0]!;
  const { charge, time } = current(s);
  // Hydrogen the cell made (Faraday, counted step by step by the electrical solver).
  const sup = (st: SystemState) => Object.values(st.entities).find(isSupply);
  const moles = (sup(s.result.final)?.state.made?.['hydrogen'] ?? 0) - (sup(s.result.initial)?.state.made?.['hydrogen'] ?? 0);
  const h2 = apply('thermal.gas-volume', moles, GAS_CONSTANT.value, temp(s.result.initial), STANDARD_ATMOSPHERE.value);
  return {
    correct: h2 < 1e-5 ? 'few' : h2 < 1e-4 ? 'tens' : 'hundreds',
    why: msg('electrolysis-answer-why'),
    say: both((l) => tl(l, 'electrolysis-answer-say', { h2: sig(h2 * 1e6, 2, l) })),
    text: both((l) =>
      tl(l, 'electrolysis-answer-text', { time: D(time, l), charge: Q(charge, 'C', l), h2: Q(h2 * 1e6, 'mL', l) }),
    ),
  };
};
