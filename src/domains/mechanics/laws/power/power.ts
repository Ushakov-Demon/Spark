import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_POWER } from '../../curriculum.js';
import { work } from '../mechanical-work/work.js';

/** Power — how fast work is done: N = A / t. */
export const power = (work: number, time: number): number => work / time;

export default defineFormula({
  id: 'mechanics.power',
  law: 'power',
  title: msg('formula-mechanics-power'),
  latex: 'N = \\dfrac{A}{t}',
  plain: 'N = A / t',
  argSymbols: ['A', 't'],
  resultSymbol: 'N',
  variables: {
    N: { name: msg('formula-mechanics-power-n-name'), unit: 'W' },
    A: { name: msg('formula-mechanics-power-a-name'), unit: 'J' },
    t: { name: msg('formula-mechanics-speed-t-name'), unit: 's' },
  },
  curriculum: UA_POWER,
  explanation: {
    novice: msg('formula-mechanics-power-explanation-novice'),
    school: msg('formula-mechanics-power-explanation-school'),
  },
  compute: power,
  examples: [{ args: [1412.064, 4], expected: 353.016, note: 'one floor run up in 4 s' }],
  textSource: 'spark',
  reviewed: false,
});
