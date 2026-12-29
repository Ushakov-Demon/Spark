import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** A length on a model from the real one: l = k·L. */
export const modelLength = (scale: number, real: number): number => scale * real;

export default defineFormula({
  id: 'mechanics.model-length',
  law: 'map-scale',
  title: msg('formula-mechanics-model-length'),
  latex: 'l = k L',
  plain: 'l = k · L',
  argSymbols: ['k', 'L'],
  resultSymbol: 'l',
  variables: {
    'k': { name: msg('formula-mechanics-model-scale-k-name'), unit: '' },
    'L': { name: msg('formula-mechanics-model-length-big-l-name'), unit: 'm' },
    'l': { name: msg('formula-mechanics-model-length-l-name'), unit: 'm' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-model-length-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-model-length-explanation-novice'),
    school: msg('formula-mechanics-model-length-explanation-school'),
  },
  compute: modelLength,
  examples: [{ args: [1.436e-10, 149600000000], expected: 21.48256, note: 'the Earth’s distance from a 20 cm Sun, m' }],
  textSource: 'spark',
  reviewed: false,
});
