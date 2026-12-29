import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_ENERGY } from '../../curriculum.js';

/** The potential energy of a body raised by h: Eп = m·g·h. */
export const potentialEnergy = (mass: number, g: number, height: number): number => mass * g * height;

export default defineFormula({
  id: 'mechanics.potential-energy',
  law: 'mechanical-energy',
  title: msg('formula-mechanics-potential-energy'),
  latex: 'E_п = m \\cdot g \\cdot h',
  plain: 'Eп = m · g · h',
  argSymbols: ['m', 'g', 'h'],
  resultSymbol: 'Eп',
  variables: {
    'Eп': { name: msg('formula-mechanics-potential-energy-e-name'), unit: 'J' },
    m: { name: msg('formula-mechanics-weight-m-name'), unit: 'kg' },
    g: { name: msg('formula-mechanics-weight-g-name'), unit: 'N/kg' },
    h: { name: msg('formula-mechanics-potential-energy-h-name'), unit: 'm' },
  },
  curriculum: UA_ENERGY,
  explanation: {
    novice: msg('formula-mechanics-potential-energy-explanation-novice'),
    school: msg('formula-mechanics-potential-energy-explanation-school'),
  },
  compute: potentialEnergy,
  examples: [{ args: [0.0027, 9.80665, 1], expected: 0.026478, note: 'a table tennis ball 1 m up' }],
  textSource: 'spark',
  reviewed: false,
});
