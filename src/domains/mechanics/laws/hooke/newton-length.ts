import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_HOOKE } from '../../curriculum.js';

/** The length of one newton on a home-made dynamometer’s scale: l₁ = x / F (the spring’s stretch under a known force). */
export const newtonLength = (stretch: number, force: number): number => stretch / force;

export default defineFormula({
  id: 'mechanics.newton-length',
  law: 'hooke',
  title: msg('formula-mechanics-newton-length'),
  latex: 'l_1 = \\dfrac{x}{F}',
  plain: 'l₁ = x / F',
  argSymbols: ['x', 'F'],
  resultSymbol: 'l₁',
  variables: {
    'x': { name: msg('formula-mechanics-stiffness-x-name'), unit: 'm' },
    'F': { name: msg('formula-mechanics-stiffness-f-name'), unit: 'N' },
    'l₁': { name: msg('formula-mechanics-newton-length-l-name'), unit: 'm' },
  },
  curriculum: UA_HOOKE,
  explanation: {
    novice: msg('formula-mechanics-newton-length-explanation-novice'),
    school: msg('formula-mechanics-newton-length-explanation-school'),
  },
  compute: newtonLength,
  examples: [{ args: [0.025, 1], expected: 0.025, note: 'a spring stretched 2.5 cm by 1 N, m' }],
  textSource: 'spark',
  reviewed: false,
});
