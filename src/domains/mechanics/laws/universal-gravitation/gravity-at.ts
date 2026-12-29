import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_GRAVITY } from '../../curriculum.js';

/** Gravity's pull per kilogram at a distance r from the centre of a body of gravitational parameter μ: g = μ / r². */
export const gravityAt = (mu: number, r: number): number => mu / (r * r);

export default defineFormula({
  id: 'mechanics.gravity-at',
  law: 'universal-gravitation',
  title: msg('formula-mechanics-gravity-at'),
  latex: 'g = \\dfrac{\\mu}{r^2}',
  plain: 'g = μ / r²',
  argSymbols: ['μ', 'r'],
  resultSymbol: 'g',
  variables: {
    g: { name: msg('formula-mechanics-gravity-at-g-name'), unit: 'N/kg' },
    μ: { name: msg('formula-mechanics-gravity-at-mu-name'), unit: 'm³/s²' },
    r: { name: msg('formula-mechanics-gravity-at-r-name'), unit: 'm' },
  },
  curriculum: UA_GRAVITY,
  explanation: {
    novice: msg('formula-mechanics-gravity-at-explanation-novice'),
    school: msg('formula-mechanics-gravity-at-explanation-school'),
  },
  compute: gravityAt,
  examples: [{ args: [3.986004418e14, 6571000], expected: 9.231554571917702, note: '200 km over the Earth' }],
  textSource: 'spark',
  reviewed: false,
});
