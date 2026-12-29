import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_PERIOD } from '../../curriculum.js';

/** Period of a repeating motion: the time of N turns (or swings) over N, T = t / N. */
export const period = (time: number, count: number): number => time / count;

export default defineFormula({
  id: 'mechanics.period',
  law: 'period',
  title: msg('formula-mechanics-period'),
  latex: 'T = \\frac{t}{N}',
  plain: 'T = t / N',
  argSymbols: ['t', 'N'],
  resultSymbol: 'T',
  variables: {
    T: { name: msg('formula-mechanics-period-t-name'), unit: 's' },
    t: { name: msg('formula-mechanics-speed-t-name'), unit: 's' },
    N: { name: msg('formula-mechanics-period-n-name'), unit: '' },
  },
  curriculum: UA_PERIOD,
  explanation: {
    novice: msg('formula-mechanics-period-explanation-novice'),
    school: msg('formula-mechanics-period-explanation-school'),
  },
  compute: period,
  examples: [{ args: [13.9, 10], expected: 1.39, note: '10 turns in 13.9 s' }],
  textSource: 'spark',
  reviewed: false,
});
