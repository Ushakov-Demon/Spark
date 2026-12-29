import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';

/** The path of a body speeding up steadily from rest, m: s = a·t² / 2. */
export const acceleratedPath = (acceleration: number, time: number): number => (acceleration * time ** 2) / 2;

export default defineFormula({
  id: 'mechanics.accelerated-path',
  law: 'uniform-acceleration',
  title: msg('formula-mechanics-accelerated-path'),
  latex: 's = \\dfrac{a t^2}{2}',
  plain: 's = a·t² / 2',
  argSymbols: ['a', 't'],
  resultSymbol: 's',
  variables: {
    'a': { name: msg('formula-mechanics-accelerated-path-a-name'), unit: 'm/s²' },
    't': { name: msg('formula-mechanics-accelerated-path-t-name'), unit: 's' },
    's': { name: msg('formula-mechanics-accelerated-path-s-name'), unit: 'm' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-accelerated-path-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-accelerated-path-explanation-novice'),
    school: msg('formula-mechanics-accelerated-path-explanation-school'),
  },
  compute: acceleratedPath,
  examples: [{ args: [0.7, 0.5], expected: 0.0875, note: '0.7 m/s² for half a second' }],
  textSource: 'spark',
  reviewed: false,
});
