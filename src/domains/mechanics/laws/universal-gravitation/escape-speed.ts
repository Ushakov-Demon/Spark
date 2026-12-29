import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** The speed that takes a body away for good from a distance r: v = √(2μ / r). */
export const escapeSpeed = (mu: number, r: number): number => Math.sqrt((2 * mu) / r);

export default defineFormula({
  id: 'mechanics.escape-speed',
  law: 'universal-gravitation',
  title: msg('formula-mechanics-escape-speed'),
  latex: 'v_2 = \\sqrt{\\dfrac{2\\mu}{r}}',
  plain: 'v₂ = √(2μ / r)',
  argSymbols: ['μ', 'r'],
  resultSymbol: 'v₂',
  variables: {
    'v₂': { name: msg('formula-mechanics-escape-speed-v-name'), unit: 'm/s' },
    μ: { name: msg('formula-mechanics-escape-speed-mu-name'), unit: 'm³/s²' },
    r: { name: msg('formula-mechanics-escape-speed-r-name'), unit: 'm' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-escape-speed-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-escape-speed-explanation-novice'),
    school: msg('formula-mechanics-escape-speed-explanation-school'),
  },
  compute: escapeSpeed,
  examples: [{ args: [3.986004418e14, 6571000], expected: 11014.585338728937, note: 'away for good from 200 km up' }],
  textSource: 'spark',
  reviewed: false,
});
