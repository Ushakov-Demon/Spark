import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** Time to cover a path from rest with a steady acceleration: t = √(2s / a). */
export const acceleratedTime = (path: number, acceleration: number): number => Math.sqrt((2 * path) / acceleration);

export default defineFormula({
  id: 'mechanics.accelerated-time',
  law: 'uniform-acceleration',
  title: msg('formula-mechanics-accelerated-time'),
  latex: 't = \\sqrt{\\dfrac{2s}{a}}',
  plain: 't = √(2s / a)',
  argSymbols: ['s', 'a'],
  resultSymbol: 't',
  variables: {
    's': { name: msg('formula-mechanics-accelerated-path-s-name'), unit: 'm' },
    'a': { name: msg('formula-mechanics-accelerated-path-a-name'), unit: 'm/s²' },
    't': { name: msg('formula-mechanics-accelerated-path-t-name'), unit: 's' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-accelerated-time-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-accelerated-time-explanation-novice'),
    school: msg('formula-mechanics-accelerated-time-explanation-school'),
  },
  compute: acceleratedTime,
  examples: [{ args: [1, 0.5], expected: 2, note: '1 m at 0.5 m/s², s' }],
  textSource: 'spark',
  reviewed: false,
});
