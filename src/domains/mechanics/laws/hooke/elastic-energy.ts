import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_ENERGY } from '../../curriculum.js';

/** The energy stored in a stretched (or twisted) elastic body, J: E = k·x² / 2 — the work of a force growing from 0 to k·x. */
export const elasticEnergy = (stiffness: number, extension: number): number => (stiffness * extension ** 2) / 2;

export default defineFormula({
  id: 'mechanics.elastic-energy',
  law: 'hooke',
  title: msg('formula-mechanics-elastic-energy'),
  latex: 'E = \\dfrac{k x^2}{2}',
  plain: 'E = k·x² / 2',
  argSymbols: ['k', 'x'],
  resultSymbol: 'E',
  variables: {
    'k': { name: msg('formula-mechanics-elastic-energy-k-name'), unit: 'N/m' },
    'x': { name: msg('formula-mechanics-elastic-energy-x-name'), unit: 'm' },
    'E': { name: msg('formula-mechanics-elastic-energy-e-name'), unit: 'J' },
  },
  curriculum: UA_ENERGY,
  explanation: {
    novice: msg('formula-mechanics-elastic-energy-explanation-novice'),
    school: msg('formula-mechanics-elastic-energy-explanation-school'),
  },
  compute: elasticEnergy,
  examples: [{ args: [20, 0.1], expected: 0.10000000000000002, note: 'a rubber band of 20 N/m stretched by 10 cm' }],
  textSource: 'spark',
  reviewed: false,
});
