import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_FRICTION } from '../../curriculum.js';

/** Coefficient of sliding friction from a measurement: μ = F / N — the pull that keeps a block sliding over its pressing force. */
export const frictionCoefficient = (friction: number, normalForce: number): number => friction / normalForce;

export default defineFormula({
  id: 'mechanics.friction-coefficient',
  law: 'friction',
  title: msg('formula-mechanics-friction-coefficient'),
  latex: '\\mu = \\dfrac{F}{N}',
  plain: 'μ = F / N',
  argSymbols: ['F', 'N'],
  resultSymbol: 'μ',
  variables: {
    'F': { name: msg('formula-mechanics-friction-f-name'), unit: 'N' },
    'N': { name: msg('formula-mechanics-friction-n-name'), unit: 'N' },
    'μ': { name: msg('formula-mechanics-friction-variables-name'), unit: '' },
  },
  curriculum: UA_FRICTION,
  explanation: {
    novice: msg('formula-mechanics-friction-coefficient-explanation-novice'),
    school: msg('formula-mechanics-friction-coefficient-explanation-school'),
  },
  compute: frictionCoefficient,
  examples: [{ args: [0.6, 2], expected: 0.3, note: '0.6 N to slide a 2 N block' }],
  textSource: 'spark',
  reviewed: false,
});
