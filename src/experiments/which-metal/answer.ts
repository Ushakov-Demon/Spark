import { kelvin, kilograms, specificHeat } from '../../core/units.js';
import { apply } from '../../domains/apply.js';
import { COMPONENTS } from '../../components/index.js';
import { sig } from '../../explain/format.js';
import { msg, t as tl } from '../../knowledge/messages.js';
import { blockOf, celsius as C, CW, K0, ratio, sampleTemp as temp, settleWith } from '../../scenarios/answer-kit.js';
import { both, WATER } from '../../scenarios/preset-kit.js';
import type { PresetAnswer, PresetRun } from '../../scenarios/preset-answers.js';

export const answer_which_metal = ({ steps, simulation }: PresetRun): PresetAnswer => {
  const s = steps[0]!;
  const block = blockOf(s);
  const real = temp(s.result.final);
  const other = block ? settleWith(s.params, { ...block, substance: block.substance === 'copper' ? 'aluminium' : 'copper' }, simulation) : real;
  const [al, cu] = block?.substance === 'copper' ? [other, real] : [real, other];
  const cAl = COMPONENTS.aluminium.phases.solid!.specificHeat!.value;
  const cCu = COMPONENTS.copper.phases.solid!.specificHeat!.value;
  // The heat balance with no losses: where the water would come to with each block.
  const p = s.params;
  const water = { mass: kilograms(apply('mechanics.density-mass', WATER, p.liters / 1000)), specificHeat: specificHeat(CW), temperature: kelvin(p.startTemp + K0) };
  const balance = (c: number) => (block ? apply('thermal.equilibrium-temperature', [water, { mass: kilograms(block.mass), specificHeat: specificHeat(c), temperature: kelvin(block.temperature) }]) : 0);
  const [alT, cuT] = [balance(cAl), balance(cCu)];
  return {
    why: msg('which-metal-answer-why'),
    // (A block too small to tell them apart: within 0.3 °C it is «the same».)
    say: both((l) => (Math.abs(al - cu) <= 0.3 ? tl(l, 'which-metal-answer-say-same') : al > cu ? tl(l, 'which-metal-answer-say') : tl(l, 'which-metal-answer-say-2'))),
    text: both((l) =>
      tl(l, 'which-metal-answer-text', { al: C(al, l), cu: C(cu, l), cAl: sig(cAl, 3, l), cCu: sig(cCu, 3, l), cAl2: ratio(cAl, cCu, l), alT: C(alT, l), cuT: C(cuT, l) }),
    ),
    correct: al > cu + 0.3 ? 'al' : cu > al + 0.3 ? 'cu' : 'same',
  };
};
