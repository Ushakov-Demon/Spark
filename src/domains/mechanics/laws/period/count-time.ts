import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** Time from a count of equal ticks: t = N / n — so many frames N of a video shot at n frames a second. */
export const countTime = (count: number, rate: number): number => count / rate;

export default defineFormula({
  id: 'mechanics.count-time',
  law: 'period',
  title: msg('formula-mechanics-count-time'),
  latex: 't = \\dfrac{N}{n}',
  plain: 't = N / n',
  argSymbols: ['N', 'n'],
  resultSymbol: 't',
  variables: {
    'N': { name: msg('formula-mechanics-count-time-n-name'), unit: '' },
    'n': { name: msg('formula-mechanics-count-time-f-name'), unit: '1/s' },
    't': { name: msg('formula-mechanics-speed-t-name'), unit: 's' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-count-time-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-count-time-explanation-novice'),
    school: msg('formula-mechanics-count-time-explanation-school'),
  },
  compute: countTime,
  examples: [{ args: [11, 30], expected: 0.36666666666666664, note: '11 frames at 30 frames a second, s' }],
  textSource: 'spark',
  reviewed: false,
});
