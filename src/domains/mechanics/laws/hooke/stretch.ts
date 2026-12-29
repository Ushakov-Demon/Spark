import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_HOOKE } from '../../curriculum.js';

/** How far a spring stretches under a force: x = F / k (Hooke’s law read for the stretch). */
export const stretch = (force: number, stiffness: number): number => force / stiffness;

export default defineFormula({
  id: 'mechanics.stretch',
  law: 'hooke',
  title: msg('formula-mechanics-stretch'),
  latex: 'x = \\dfrac{F}{k}',
  plain: 'x = F / k',
  argSymbols: ['F', 'k'],
  resultSymbol: 'x',
  variables: {
    'F': { name: msg('formula-mechanics-stiffness-f-name'), unit: 'N' },
    'k': { name: msg('formula-mechanics-stiffness-k-name'), unit: 'N/m' },
    'x': { name: msg('formula-mechanics-stiffness-x-name'), unit: 'm' },
  },
  curriculum: UA_HOOKE,
  explanation: {
    novice: msg('formula-mechanics-stretch-explanation-novice'),
    school: msg('formula-mechanics-stretch-explanation-school'),
  },
  compute: stretch,
  examples: [{ args: [1, 40], expected: 0.025, note: '1 N on a 40 N/m spring, m' }],
  textSource: 'spark',
  reviewed: false,
});
