import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_SIMPLE_MACHINES } from '../../curriculum.js';

/**
 * A load hung on pulleys, held by so many sections of one rope: the rope's pull F = (P + P_moving) / n (P_moving — the
 * weight of the pulleys that rise with the load; friction left out). A fixed pulley alone: n = 1, it only turns the
 * force; a movable one: n = 2.
 */
export const pulleyForce = (load: number, ropes: number, movingWeight = 0): number => (load + movingWeight) / ropes;

export default defineFormula({
  id: 'mechanics.pulley',
  law: 'pulley',
  title: msg('formula-mechanics-pulley'),
  latex: 'F = \\dfrac{P + P_\\text{б}}{n}, \\quad s = n h',
  plain: 'F = (P + P_б) / n,  s = n·h',
  argSymbols: ['P', 'n', 'P_б'],
  resultSymbol: 'F',
  variables: {
    F: { name: msg('formula-mechanics-pulley-f-name'), unit: 'N' },
    P: { name: msg('formula-mechanics-pulley-p-name'), unit: 'N' },
    n: { name: msg('formula-mechanics-pulley-n-name'), unit: '1' },
    'P_б': { name: msg('formula-mechanics-pulley-p-name-2'), unit: 'N' },
  },
  curriculum: UA_SIMPLE_MACHINES,
  explanation: {
    novice: msg('formula-mechanics-pulley-explanation-novice'),
    school: msg('formula-mechanics-pulley-explanation-school'),
  },
  compute: pulleyForce,
  examples: [{ args: [2.94, 2, 0.39], expected: 1.665, note: '300 g on a 40 g movable pulley' }],
  textSource: 'spark',
  reviewed: false,
});
