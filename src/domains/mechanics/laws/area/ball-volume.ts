import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** Volume of a ball from its diameter: V = π·D³ / 6. */
export const ballVolume = (diameter: number): number => (Math.PI / 6) * diameter ** 3;

export default defineFormula({
  id: 'mechanics.ball-volume',
  law: 'area',
  title: msg('formula-mechanics-ball-volume'),
  latex: 'V = \\dfrac{\\pi D^3}{6}',
  plain: 'V = π·D³ / 6',
  argSymbols: ['D'],
  resultSymbol: 'V',
  variables: {
    'D': { name: msg('formula-mechanics-ball-volume-d-name'), unit: 'm' },
    'V': { name: msg('formula-mechanics-ball-volume-v-name'), unit: 'm³' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-ball-volume-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-ball-volume-explanation-novice'),
    school: msg('formula-mechanics-ball-volume-explanation-school'),
  },
  compute: ballVolume,
  examples: [{ args: [0.3], expected: 0.014137166941154066, note: 'a 30 cm balloon, m³' }],
  textSource: 'spark',
  reviewed: false,
});
