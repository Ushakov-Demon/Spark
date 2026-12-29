import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';

/** The speed of a body speeded up steadily from rest over a path, m/s: v = √(2·a·s). */
export const acceleratedSpeed = (acceleration: number, path: number): number => Math.sqrt(2 * acceleration * path);

export default defineFormula({
  id: 'mechanics.accelerated-speed',
  law: 'uniform-acceleration',
  title: msg('formula-mechanics-accelerated-speed'),
  latex: 'v = \\sqrt{2 a s}',
  plain: 'v = √(2·a·s)',
  argSymbols: ['a', 's'],
  resultSymbol: 'v',
  variables: {
    'a': { name: msg('formula-mechanics-accelerated-speed-a-name'), unit: 'm/s²' },
    's': { name: msg('formula-mechanics-accelerated-speed-s-name'), unit: 'm' },
    'v': { name: msg('formula-mechanics-accelerated-speed-v-name'), unit: 'm/s' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-accelerated-speed-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-accelerated-speed-explanation-novice'),
    school: msg('formula-mechanics-accelerated-speed-explanation-school'),
  },
  compute: acceleratedSpeed,
  examples: [{ args: [0.7, 0.4], expected: 0.7483314773547882, note: '0.7 m/s² over 40 cm' }],
  textSource: 'spark',
  reviewed: false,
});
