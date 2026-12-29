import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_ENERGY } from '../../curriculum.js';

/** Thrown straight up at a speed v, a body (a jet of water) rises until its kinetic energy is all potential: h = v² / (2·g). */
export const riseHeight = (speed: number, g: number): number => (speed * speed) / (2 * g);

export default defineFormula({
  id: 'mechanics.rise-height',
  law: 'mechanical-energy',
  title: msg('formula-mechanics-rise-height'),
  latex: 'h = \\dfrac{v^2}{2 g}',
  plain: 'h = v² / (2·g)',
  argSymbols: ['v', 'g'],
  resultSymbol: 'h',
  variables: {
    h: { name: msg('formula-mechanics-rise-height-h-name'), unit: 'm' },
    v: { name: msg('formula-mechanics-rise-height-v-name'), unit: 'm/s' },
    g: { name: msg('formula-mechanics-weight-g-name'), unit: 'm/s²' },
  },
  curriculum: UA_ENERGY,
  explanation: {
    novice: msg('formula-mechanics-rise-height-explanation-novice'),
    school: msg('formula-mechanics-rise-height-explanation-school'),
  },
  compute: riseHeight,
  examples: [{ args: [3.1315, 9.80665], expected: 0.5, note: 'a jet at 3.13 m/s rises half a metre' }],
  textSource: 'spark',
  reviewed: false,
});
