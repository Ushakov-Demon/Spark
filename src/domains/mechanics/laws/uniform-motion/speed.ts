import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_UNIFORM } from '../../curriculum.js';

/** Average speed: the path over the time it took, v = l / t. */
export const averageSpeed = (path: number, time: number): number => path / time;

export default defineFormula({
  id: 'mechanics.speed',
  law: 'uniform-motion',
  title: msg('formula-mechanics-speed'),
  latex: 'v = \\frac{l}{t}',
  plain: 'v = l / t',
  argSymbols: ['l', 't'],
  resultSymbol: 'v',
  variables: {
    v: { name: msg('formula-mechanics-speed-v-name'), unit: 'm/s' },
    l: { name: msg('formula-mechanics-speed-l-name'), unit: 'm' },
    t: { name: msg('formula-mechanics-speed-t-name'), unit: 's' },
  },
  curriculum: UA_UNIFORM,
  explanation: {
    novice: msg('formula-mechanics-speed-explanation-novice'),
    school: msg('formula-mechanics-speed-explanation-school'),
  },
  compute: averageSpeed,
  examples: [{ args: [0.12, 57.7], expected: 0.00208, note: '12 cm in 57.7 s' }],
  textSource: 'spark',
  reviewed: false,
});
