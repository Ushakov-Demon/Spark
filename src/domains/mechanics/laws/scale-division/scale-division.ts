import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_ROWS } from '../../curriculum.js';

/** The value of a scale's division: two neighbouring numbered marks a > b and the n divisions between them, c = (a − b) / n. */
export const scaleDivision = (a: number, b: number, n: number): number => (a - b) / n;

export default defineFormula({
  id: 'mechanics.scale-division',
  law: 'scale-division',
  title: msg('formula-mechanics-scale-division'),
  latex: 'c = \\dfrac{a - b}{n}',
  plain: 'c = (a − b) / n',
  argSymbols: ['a', 'b', 'n'],
  resultSymbol: 'c',
  variables: {
    c: { name: msg('formula-mechanics-scale-division-c-name'), unit: '' },
    a: { name: msg('formula-mechanics-scale-division-a-name'), unit: '' },
    b: { name: msg('formula-mechanics-scale-division-b-name'), unit: '' },
    n: { name: msg('formula-mechanics-scale-division-n-name'), unit: '' },
  },
  curriculum: UA_ROWS,
  explanation: {
    novice: msg('formula-mechanics-scale-division-explanation-novice'),
    school: msg('formula-mechanics-scale-division-explanation-school'),
  },
  compute: scaleDivision,
  examples: [{ args: [10, 0, 10], expected: 1, note: 'a thermometer: 10 divisions between 0 and 10 °C' }],
  textSource: 'spark',
  reviewed: false,
});
