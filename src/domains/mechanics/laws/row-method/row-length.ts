import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_ROWS } from '../../curriculum.js';

/** Length of a row of equal things: L = N·d — so many steps of the same height, so many equal gaps on a photo. */
export const rowLength = (count: number, size: number): number => count * size;

export default defineFormula({
  id: 'mechanics.row-length',
  law: 'row-method',
  title: msg('formula-mechanics-row-length'),
  latex: 'L = N d',
  plain: 'L = N · d',
  argSymbols: ['N', 'd'],
  resultSymbol: 'L',
  variables: {
    'N': { name: msg('formula-mechanics-row-size-n-name'), unit: '' },
    'd': { name: msg('formula-mechanics-row-size-d-name'), unit: 'm' },
    'L': { name: msg('formula-mechanics-row-size-l-name'), unit: 'm' },
  },
  curriculum: UA_ROWS,
  explanation: {
    novice: msg('formula-mechanics-row-length-explanation-novice'),
    school: msg('formula-mechanics-row-length-explanation-school'),
  },
  compute: rowLength,
  examples: [{ args: [10, 0.17], expected: 1.7000000000000002, note: 'ten 17 cm steps, m' }],
  textSource: 'spark',
  reviewed: false,
});
