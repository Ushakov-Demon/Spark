import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_GRAVITY_MASS } from '../../curriculum.js';

/** The force of gravity on a body near the Earth: its mass times the pull per kilogram, F = m·g. */
export const gravityForce = (mass: number, g: number): number => mass * g;

export default defineFormula({
  id: 'mechanics.gravity-force',
  law: 'universal-gravitation',
  title: msg('formula-mechanics-gravity-force'),
  latex: 'F_{тяж} = m \\cdot g',
  plain: 'F_тяж = m · g',
  argSymbols: ['m', 'g'],
  resultSymbol: 'F_тяж',
  variables: {
    F_тяж: { name: msg('formula-mechanics-gravity-force-f-name'), unit: 'N' },
    m: { name: msg('formula-mechanics-weight-m-name'), unit: 'kg' },
    g: { name: msg('formula-mechanics-weight-g-name'), unit: 'N/kg' },
  },
  curriculum: UA_GRAVITY_MASS,
  explanation: {
    novice: msg('formula-mechanics-gravity-force-explanation-novice'),
    school: msg('formula-mechanics-gravity-force-explanation-school'),
  },
  compute: gravityForce,
  examples: [{ args: [0.4, 9.80665], expected: 3.92266, note: 'four 100 g weights' }],
  textSource: 'spark',
  reviewed: false,
});
