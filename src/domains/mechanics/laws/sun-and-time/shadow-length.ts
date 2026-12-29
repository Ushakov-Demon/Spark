import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_SUN_TIME } from '../../curriculum.js';

/** The shadow of an upright stick, m: L = H / tg h, h — the Sun's height. */
export const shadowLength = (height: number, altitude: number): number => height / Math.tan((altitude * Math.PI) / 180);

export default defineFormula({
  id: 'mechanics.shadow-length',
  law: 'sun-and-time',
  title: msg('formula-mechanics-shadow-length'),
  latex: 'L = \\dfrac{H}{\\operatorname{tg} h}',
  plain: 'L = H / tg h',
  argSymbols: ['H', 'h'],
  resultSymbol: 'L',
  variables: {
    'H': { name: msg('formula-mechanics-shadow-length-height-name'), unit: 'm' },
    'h': { name: msg('formula-mechanics-shadow-length-h-name'), unit: '°' },
    'L': { name: msg('formula-mechanics-shadow-length-l-name'), unit: 'm' },
  },
  curriculum: UA_SUN_TIME,
  explanation: {
    novice: msg('formula-mechanics-shadow-length-explanation-novice'),
    school: msg('formula-mechanics-shadow-length-explanation-school'),
  },
  compute: shadowLength,
  examples: [{ args: [1, 39.55], expected: 1.2109424027866238, note: 'a 1 m stick, the Sun 39.55° high' }],
  textSource: 'spark',
  reviewed: false,
});
