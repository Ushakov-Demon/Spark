import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** The scale of a model (a map, a plan): k = d / D — its size over the size of what it shows. */
export const modelScale = (model: number, real: number): number => model / real;

export default defineFormula({
  id: 'mechanics.model-scale',
  law: 'map-scale',
  title: msg('formula-mechanics-model-scale'),
  latex: 'k = \\dfrac{d}{D}',
  plain: 'k = d / D',
  argSymbols: ['d', 'D'],
  resultSymbol: 'k',
  variables: {
    'd': { name: msg('formula-mechanics-model-scale-d-name'), unit: 'm' },
    'D': { name: msg('formula-mechanics-model-scale-big-d-name'), unit: 'm' },
    'k': { name: msg('formula-mechanics-model-scale-k-name'), unit: '' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-model-scale-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-model-scale-explanation-novice'),
    school: msg('formula-mechanics-model-scale-explanation-school'),
  },
  compute: modelScale,
  examples: [{ args: [0.2, 1392700000], expected: 1.4360594528613484e-10, note: 'a 20 cm Sun' }],
  textSource: 'spark',
  reviewed: false,
});
