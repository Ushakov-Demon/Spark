import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_PERIOD } from '../../curriculum.js';

/** Speed of a point going round a circle: v = 2πR / T — the circumference in one period. */
export const periodSpeed = (radius: number, period: number): number => (2 * Math.PI * radius) / period;

export default defineFormula({
  id: 'mechanics.period-speed',
  law: 'period',
  title: msg('formula-mechanics-period-speed'),
  latex: 'v = \\dfrac{2\\pi R}{T}',
  plain: 'v = 2πR / T',
  argSymbols: ['R', 'T'],
  resultSymbol: 'v',
  variables: {
    'R': { name: msg('formula-mechanics-period-speed-r-name'), unit: 'm' },
    'T': { name: msg('formula-mechanics-period-t-name'), unit: 's' },
    'v': { name: msg('formula-mechanics-speed-v-name'), unit: 'm/s' },
  },
  curriculum: UA_PERIOD,
  explanation: {
    novice: msg('formula-mechanics-period-speed-explanation-novice'),
    school: msg('formula-mechanics-period-speed-explanation-school'),
  },
  compute: periodSpeed,
  examples: [{ args: [0.2, 2], expected: 0.6283185307179586, note: 'a 20 cm circle once in 2 s, m/s' }],
  textSource: 'spark',
  reviewed: false,
});
