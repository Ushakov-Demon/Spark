import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_PENDULUM } from '../../curriculum.js';

/** Period of a pendulum swinging a little: T = 2π·√(l / g). */
export const pendulumPeriod = (length: number, g: number): number => 2 * Math.PI * Math.sqrt(length / g);

export default defineFormula({
  id: 'mechanics.pendulum',
  law: 'pendulum',
  title: msg('formula-mechanics-pendulum'),
  latex: 'T = 2\\pi \\sqrt{\\frac{l}{g}}',
  plain: 'T = 2π · √(l / g)',
  argSymbols: ['l', 'g'],
  resultSymbol: 'T',
  variables: {
    T: { name: msg('formula-mechanics-pendulum-t-name'), unit: 's' },
    l: { name: msg('formula-mechanics-pendulum-l-name'), unit: 'm' },
    g: { name: msg('formula-mechanics-weight-g-name'), unit: 'm/s²' },
  },
  curriculum: UA_PENDULUM,
  explanation: {
    novice: msg('formula-mechanics-pendulum-explanation-novice'),
    school: msg('formula-mechanics-pendulum-explanation-school'),
  },
  compute: pendulumPeriod,
  examples: [{ args: [1, 9.81], expected: 2.0060666807106475, note: 'a 1 m pendulum' }],
  textSource: 'spark',
  reviewed: false,
});
