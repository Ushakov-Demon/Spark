import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_WEIGHT } from '../../curriculum.js';

/** The force of gravity on each kilogram: g = P / m — the same for every body at one place. */
export const weightPerMass = (weight: number, mass: number): number => weight / mass;

export default defineFormula({
  id: 'mechanics.weight-per-mass',
  law: 'weight',
  title: msg('formula-mechanics-weight-per-mass'),
  latex: 'g = \\dfrac{P}{m}',
  plain: 'g = P / m',
  argSymbols: ['P', 'm'],
  resultSymbol: 'g',
  variables: {
    'P': { name: msg('formula-mechanics-weight-p-name'), unit: 'N' },
    'm': { name: msg('formula-mechanics-weight-m-name'), unit: 'kg' },
    'g': { name: msg('formula-mechanics-weight-g-name'), unit: 'N/kg' },
  },
  curriculum: UA_WEIGHT,
  explanation: {
    novice: msg('formula-mechanics-weight-per-mass-explanation-novice'),
    school: msg('formula-mechanics-weight-per-mass-explanation-school'),
  },
  compute: weightPerMass,
  examples: [{ args: [3.9, 0.4], expected: 9.75, note: '3.9 N on 0.4 kg, N/kg' }],
  textSource: 'spark',
  reviewed: false,
});
