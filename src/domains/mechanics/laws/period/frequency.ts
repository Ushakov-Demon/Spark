import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_PERIOD } from '../../curriculum.js';

/** Frequency of rotation, turns a second: n = N / t — so many turns N in the time t. */
export const frequency = (count: number, time: number): number => count / time;

export default defineFormula({
  id: 'mechanics.frequency',
  law: 'period',
  title: msg('formula-mechanics-frequency'),
  latex: 'n = \\dfrac{N}{t}',
  plain: 'n = N / t',
  argSymbols: ['N', 't'],
  resultSymbol: 'n',
  variables: {
    'N': { name: msg('formula-mechanics-period-n-name'), unit: '' },
    't': { name: msg('formula-mechanics-speed-t-name'), unit: 's' },
    'n': { name: msg('formula-mechanics-frequency-n-name'), unit: '1/s' },
  },
  curriculum: UA_PERIOD,
  explanation: {
    novice: msg('formula-mechanics-frequency-explanation-novice'),
    school: msg('formula-mechanics-frequency-explanation-school'),
  },
  compute: frequency,
  examples: [{ args: [20, 40], expected: 0.5, note: '20 turns in 40 s: 0.5 turn a second' }],
  textSource: 'spark',
  reviewed: false,
});
