import { COMPONENTS, molarMass as molarMassOf } from '../../components/index.js';
import { apply } from '../../domains/apply.js';
import type { SystemState } from '../../core/state.js';
import { isSupply } from '../../domains/electrical/entities.js';
import { GAS_CONSTANT } from '../../domains/electrical/gases.js';
import { STANDARD_ATMOSPHERE } from '../../domains/mechanics/constants.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { sampleTemp as temp } from '../../scenarios/answer-kit.js';
import { both } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_copper_sulfate_electrolysis = ({ steps }: PresetRun): PresetAnswer => {
  const s = steps[steps.length - 1]!;
  const sup = (st: SystemState) => Object.values(st.entities).find(isSupply);
  const made = (k: string) => (sup(s.result.final)?.state.made?.[k] ?? 0) - (sup(s.result.initial)?.state.made?.[k] ?? 0);
  const cu = apply('thermal.moles-mass', made('copper'), molarMassOf(COMPONENTS.copper)!) * 1000;
  const o2 = apply('thermal.gas-volume', made('oxygen'), GAS_CONSTANT.value, temp(s.result.initial), STANDARD_ATMOSPHERE.value);
  return {
    ...(cu > 0 ? { correct: 'copper' } : made('hydrogen') > 0 ? { correct: 'hydrogen' } : {}),
    why: msg('copper-sulfate-electrolysis-answer-why'),
    say: msg('copper-sulfate-electrolysis-answer-say'),
    text: both((l) =>
      tl(l, 'copper-sulfate-electrolysis-answer-text', { cu: sig(cu, 2, l), o2: sig(o2 * 1e6, 2, l) }),
    ),
  };
};
