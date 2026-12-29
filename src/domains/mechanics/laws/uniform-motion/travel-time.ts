import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_UNIFORM } from '../../curriculum.js';

/** The time to go a path at a steady speed, s: t = l / v. */
export const travelTime = (path: number, speed: number): number => path / speed;

export default defineFormula({
  id: 'mechanics.travel-time',
  law: 'uniform-motion',
  title: msg('formula-mechanics-travel-time'),
  latex: 't = \\dfrac{l}{v}',
  plain: 't = l / v',
  argSymbols: ['l', 'v'],
  resultSymbol: 't',
  variables: {
    'l': { name: msg('formula-mechanics-travel-time-l-name'), unit: 'm' },
    'v': { name: msg('formula-mechanics-travel-time-v-name'), unit: 'm/s' },
    't': { name: msg('formula-mechanics-travel-time-t-name'), unit: 's' },
  },
  curriculum: UA_UNIFORM,
  explanation: {
    novice: msg('formula-mechanics-travel-time-explanation-novice'),
    school: msg('formula-mechanics-travel-time-explanation-school'),
  },
  compute: travelTime,
  examples: [{ args: [0.09, 0.004], expected: 22.5, note: 'a bubble rising 9 cm at 4 mm/s' }],
  textSource: 'spark',
  reviewed: false,
});
