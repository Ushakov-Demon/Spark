import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';

/** Acceleration of a ball rolling down a slope without slipping: a = g·sin α / (1 + I/(m·r²)); a solid ball — I = 2/5·m·r². */
export const rollingAcceleration = (g: number, sinSlope: number, inertiaShare = 2 / 5): number => (g * sinSlope) / (1 + inertiaShare);

export default defineFormula({
  id: 'mechanics.rolling-acceleration',
  law: 'mechanical-energy',
  title: msg('formula-mechanics-rolling-acceleration'),
  latex: 'a = \\dfrac{g \\sin\\alpha}{1 + k}',
  plain: 'a = g·sin α / (1 + k)',
  argSymbols: ['g', 'sin α', 'k'],
  resultSymbol: 'a',
  variables: {
    'g': { name: msg('formula-mechanics-rolling-acceleration-g-name'), unit: 'N/kg' },
    'sin α': { name: msg('formula-mechanics-rolling-acceleration-sin-name'), unit: '1' },
    'k': { name: msg('formula-mechanics-rolling-acceleration-k-name'), unit: '1' },
    'a': { name: msg('formula-mechanics-rolling-acceleration-a-name'), unit: 'm/s²' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-rolling-acceleration-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-rolling-acceleration-explanation-novice'),
    school: msg('formula-mechanics-rolling-acceleration-explanation-school'),
  },
  compute: rollingAcceleration,
  examples: [{ args: [9.80665, 0.1, 0.4], expected: 0.7004750000000001, note: 'a solid ball, a groove raised by 1 in 10' }],
  textSource: 'spark',
  reviewed: false,
});
