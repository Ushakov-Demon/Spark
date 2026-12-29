import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_ROWS } from '../../curriculum.js';

/** A rectangle's area: its length times its width, S = a·b. */
export const rectangleArea = (a: number, b: number): number => a * b;

export default defineFormula({
  id: 'mechanics.rectangle-area',
  law: 'area',
  title: msg('formula-mechanics-rectangle-area'),
  latex: 'S = a \\cdot b',
  plain: 'S = a · b',
  argSymbols: ['a', 'b'],
  resultSymbol: 'S',
  variables: {
    S: { name: msg('formula-mechanics-rectangle-area-s-name'), unit: 'm²' },
    a: { name: msg('formula-mechanics-rectangle-area-a-name'), unit: 'm' },
    b: { name: msg('formula-mechanics-rectangle-area-b-name'), unit: 'm' },
  },
  curriculum: UA_ROWS,
  explanation: {
    novice: msg('formula-mechanics-rectangle-area-explanation-novice'),
    school: msg('formula-mechanics-rectangle-area-explanation-school'),
  },
  compute: rectangleArea,
  examples: [{ args: [0.06, 0.04], expected: 0.0024, note: 'a 6 × 4 cm card' }],
  textSource: 'spark',
  reviewed: false,
});
