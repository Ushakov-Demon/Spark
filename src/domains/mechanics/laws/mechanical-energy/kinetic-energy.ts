import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_KINETIC } from '../../curriculum.js';

/** The kinetic energy of a body moving at a speed v: E = m·v² / 2. */
export const kineticEnergy = (mass: number, speed: number): number => (mass * speed * speed) / 2;

export default defineFormula({
  id: 'mechanics.kinetic-energy',
  law: 'mechanical-energy',
  title: msg('formula-mechanics-kinetic-energy'),
  latex: 'E_k = \\dfrac{m v^2}{2}',
  plain: 'Eₖ = m·v² / 2',
  argSymbols: ['m', 'v'],
  resultSymbol: 'Eₖ',
  variables: {
    'Eₖ': { name: msg('formula-mechanics-kinetic-energy-e-name'), unit: 'J' },
    m: { name: msg('formula-mechanics-density-m-name'), unit: 'kg' },
    v: { name: msg('formula-mechanics-kinetic-energy-v-name'), unit: 'm/s' },
  },
  curriculum: UA_KINETIC,
  explanation: {
    novice: msg('formula-mechanics-kinetic-energy-explanation-novice'),
    school: msg('formula-mechanics-kinetic-energy-explanation-school'),
  },
  compute: kineticEnergy,
  examples: [{ args: [0.064, 1.2], expected: 0.04608, note: 'a 64 g ball at 1.2 m/s' }],
  textSource: 'spark',
  reviewed: false,
});
