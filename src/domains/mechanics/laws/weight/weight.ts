import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_WEIGHT } from '../../curriculum.js';

/** Weight of a body at rest: P = m·g. */
export const weight = (mass: number, g: number): number => mass * g;

export default defineFormula({
  id: 'mechanics.weight',
  law: 'weight',
  title: msg('formula-mechanics-weight'),
  latex: 'P = m \\cdot g',
  plain: 'P = m · g',
  argSymbols: ['m', 'g'],
  resultSymbol: 'P',
  variables: {
    P: { name: msg('formula-mechanics-weight-p-name'), unit: 'N' },
    m: { name: msg('formula-mechanics-weight-m-name'), unit: 'kg' },
    g: { name: msg('formula-mechanics-weight-g-name'), unit: 'N/kg' },
  },
  curriculum: UA_WEIGHT,
  explanation: {
    novice: msg('formula-mechanics-weight-explanation-novice'),
    school: msg('formula-mechanics-weight-explanation-school'),
  },
  compute: weight,
  examples: [{ args: [0.1, 9.80665], expected: 0.980665, note: '100 g on a dynamometer' }],
  textSource: 'spark',
  reviewed: false,
});
