import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** Volume of a column (a prism, a cylinder): V = S·h — so much liquid a tube of the cross-section S holds over a height h. */
export const prismVolume = (area: number, height: number): number => area * height;

export default defineFormula({
  id: 'mechanics.prism-volume',
  law: 'area',
  title: msg('formula-mechanics-prism-volume'),
  latex: 'V = S h',
  plain: 'V = S·h',
  argSymbols: ['S', 'h'],
  resultSymbol: 'V',
  variables: {
    'S': { name: msg('formula-mechanics-prism-side-s-name'), unit: 'm²' },
    'h': { name: msg('formula-mechanics-prism-side-h-name'), unit: 'm' },
    'V': { name: msg('formula-mechanics-prism-side-v-name'), unit: 'm³' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-prism-volume-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-prism-volume-explanation-novice'),
    school: msg('formula-mechanics-prism-volume-explanation-school'),
  },
  compute: prismVolume,
  examples: [{ args: [0.00002, 0.03], expected: 6.000000000000001e-7, note: 'a 0.2 cm² tube, 3 cm of water, m³' }],
  textSource: 'spark',
  reviewed: false,
});
