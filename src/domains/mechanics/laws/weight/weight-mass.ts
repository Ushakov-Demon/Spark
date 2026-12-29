import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_WEIGHT } from '../../curriculum.js';

/** Mass of a body (or of a column of air) from its weight: m = P / g. */
export const weightMass = (weight: number, g: number): number => weight / g;

export default defineFormula({
  id: 'mechanics.weight-mass',
  law: 'weight',
  title: msg('formula-mechanics-weight-mass'),
  latex: 'm = \\dfrac{P}{g}',
  plain: 'm = P / g',
  argSymbols: ['P', 'g'],
  resultSymbol: 'm',
  variables: {
    'P': { name: msg('formula-mechanics-weight-p-name'), unit: 'N' },
    'g': { name: msg('formula-mechanics-weight-g-name'), unit: 'N/kg' },
    'm': { name: msg('formula-mechanics-weight-m-name'), unit: 'kg' },
  },
  curriculum: UA_WEIGHT,
  explanation: {
    novice: msg('formula-mechanics-weight-mass-explanation-novice'),
    school: msg('formula-mechanics-weight-mass-explanation-school'),
  },
  compute: weightMass,
  examples: [{ args: [101325, 9.81], expected: 10328.74617737003, note: 'the air above 1 m² at sea level, kg' }],
  textSource: 'spark',
  reviewed: false,
});
