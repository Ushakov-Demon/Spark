import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_SPEED } from '../../curriculum.js';
import { averageSpeed } from '../uniform-motion/speed.js';

export default defineFormula({
  id: 'mechanics.average-speed',
  law: 'average-speed',
  title: msg('formula-mechanics-average-speed'),
  latex: 'v_{сер} = \\frac{l}{t}',
  plain: 'v = l / t',
  argSymbols: ['l', 't'],
  resultSymbol: 'v',
  variables: {
    v: { name: msg('formula-mechanics-average-speed-v-name'), unit: 'm/s' },
    l: { name: msg('formula-mechanics-speed-l-name'), unit: 'm' },
    t: { name: msg('formula-mechanics-average-speed-t-name'), unit: 's' },
  },
  curriculum: UA_SPEED,
  explanation: {
    novice: msg('formula-mechanics-average-speed-explanation-novice'),
    school: msg('formula-mechanics-average-speed-explanation-school'),
  },
  compute: averageSpeed,
  examples: [{ args: [1, 2], expected: 0.5, note: '1 m in 2 s' }],
  textSource: 'spark',
  reviewed: false,
});
