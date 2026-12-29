import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_ROWS } from '../../curriculum.js';

/** The method of rows: a small body's size from a row of N of them, d = L / N. */
export const rowSize = (length: number, count: number): number => length / count;

export default defineFormula({
  id: 'mechanics.row-size',
  law: 'row-method',
  title: msg('formula-mechanics-row-size'),
  latex: 'd = \\frac{L}{N}',
  plain: 'd = L / N',
  argSymbols: ['L', 'N'],
  resultSymbol: 'd',
  variables: {
    d: { name: msg('formula-mechanics-row-size-d-name'), unit: 'm' },
    L: { name: msg('formula-mechanics-row-size-l-name'), unit: 'm' },
    N: { name: msg('formula-mechanics-row-size-n-name'), unit: '' },
  },
  curriculum: UA_ROWS,
  explanation: {
    novice: msg('formula-mechanics-row-size-explanation-novice'),
    school: msg('formula-mechanics-row-size-explanation-school'),
  },
  compute: rowSize,
  examples: [{ args: [0.065, 30], expected: 0.002167, note: '30 millet grains in 65 mm' }],
  textSource: 'spark',
  reviewed: false,
});
