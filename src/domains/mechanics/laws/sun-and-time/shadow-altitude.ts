import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_SUN_TIME } from '../../curriculum.js';

/** The Sun's height from a stick's shadow, degrees: h = arctg(H / L). */
export const shadowAltitude = (height: number, length: number): number => (Math.atan(height / length) * 180) / Math.PI;

export default defineFormula({
  id: 'mechanics.shadow-altitude',
  law: 'sun-and-time',
  title: msg('formula-mechanics-shadow-altitude'),
  latex: 'h = \\operatorname{arctg}\\dfrac{H}{L}',
  plain: 'h = arctg(H / L)',
  argSymbols: ['H', 'L'],
  resultSymbol: 'h',
  variables: {
    'H': { name: msg('formula-mechanics-shadow-altitude-height-name'), unit: 'm' },
    'L': { name: msg('formula-mechanics-shadow-altitude-l-name'), unit: 'm' },
    'h': { name: msg('formula-mechanics-shadow-altitude-h-name'), unit: '°' },
  },
  curriculum: UA_SUN_TIME,
  explanation: {
    novice: msg('formula-mechanics-shadow-altitude-explanation-novice'),
    school: msg('formula-mechanics-shadow-altitude-explanation-school'),
  },
  compute: shadowAltitude,
  examples: [{ args: [1, 1.21], expected: 39.571902813889274, note: 'a 1 m stick, a 1.21 m shadow' }],
  textSource: 'spark',
  reviewed: false,
});
