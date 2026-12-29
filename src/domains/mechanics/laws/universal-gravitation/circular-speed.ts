import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_SATELLITES } from '../../curriculum.js';

/** The speed of a circular orbit at a distance r from the centre: v = √(μ / r) (the first cosmic speed at the surface). */
export const circularSpeed = (mu: number, r: number): number => Math.sqrt(mu / r);

export default defineFormula({
  id: 'mechanics.circular-speed',
  law: 'universal-gravitation',
  title: msg('formula-mechanics-circular-speed'),
  latex: 'v_1 = \\sqrt{\\dfrac{\\mu}{r}}',
  plain: 'v₁ = √(μ / r)',
  argSymbols: ['μ', 'r'],
  resultSymbol: 'v₁',
  variables: {
    'v₁': { name: msg('formula-mechanics-circular-speed-v-name'), unit: 'm/s' },
    μ: { name: msg('formula-mechanics-circular-speed-mu-name'), unit: 'm³/s²' },
    r: { name: msg('formula-mechanics-circular-speed-r-name'), unit: 'm' },
  },
  curriculum: UA_SATELLITES,
  explanation: {
    novice: msg('formula-mechanics-circular-speed-explanation-novice'),
    school: msg('formula-mechanics-circular-speed-explanation-school'),
  },
  compute: circularSpeed,
  examples: [{ args: [3.986004418e14, 6571000], expected: 7788.487984973157, note: 'a circular orbit 200 km up' }],
  textSource: 'spark',
  reviewed: false,
});
