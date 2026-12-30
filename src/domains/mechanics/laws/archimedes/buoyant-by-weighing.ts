import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_ARCHIMEDES } from '../../curriculum.js';

/** The buoyant force by weighing: what the dynamometer loses when the body goes under, F_A = P − P′. */
export const buoyantByWeighing = (weightInAir: number, weightInLiquid: number): number => weightInAir - weightInLiquid;

export default defineFormula({
  id: 'mechanics.buoyant-by-weighing',
  law: 'archimedes',
  title: msg('formula-mechanics-buoyant-by-weighing'),
  latex: "F_A = P - P'",
  plain: 'F_A = P − P′',
  argSymbols: ['P', 'P′'],
  resultSymbol: 'F_A',
  variables: {
    P: { name: msg('formula-mechanics-buoyant-by-weighing-p-name'), unit: 'N' },
    'P′': { name: msg('formula-mechanics-buoyant-by-weighing-p2-name'), unit: 'N' },
    F_A: { name: msg('formula-mechanics-buoyant-force-f-a-name'), unit: 'N' },
  },
  curriculum: UA_ARCHIMEDES,
  explanation: {
    novice: msg('formula-mechanics-buoyant-by-weighing-explanation-novice'),
    school: msg('formula-mechanics-buoyant-by-weighing-explanation-school'),
  },
  compute: buoyantByWeighing,
  examples: [{ args: [3.9, 2.5], expected: 1.4, note: 'a body of 3.9 N shows 2.5 N in water, N' }],
  textSource: 'spark',
  reviewed: false,
});
