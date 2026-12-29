import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_FRICTION } from '../../curriculum.js';

/** Sliding friction (Amontons–Coulomb): F = μ·N. */
export const slidingFriction = (mu: number, normalForce: number): number => mu * normalForce;

export default defineFormula({
  id: 'mechanics.friction',
  law: 'friction',
  title: msg('formula-mechanics-friction'),
  latex: 'F_{тер} = \\mu \\cdot N',
  plain: 'F = μ · N',
  argSymbols: ['μ', 'N'],
  resultSymbol: 'F',
  variables: {
    F: { name: msg('formula-mechanics-friction-f-name'), unit: 'N' },
    μ: { name: msg('formula-mechanics-friction-variables-name'), unit: '' },
    N: { name: msg('formula-mechanics-friction-n-name'), unit: 'N', meaning: { school: msg('formula-mechanics-friction-meaning-school') } },
  },
  curriculum: UA_FRICTION,
  explanation: {
    novice: msg('formula-mechanics-friction-explanation-novice'),
    school: msg('formula-mechanics-friction-explanation-school'),
  },
  compute: slidingFriction,
  examples: [{ args: [0.25, 2], expected: 0.5, note: 'wood on wood, 2 N of load' }],
  textSource: 'spark',
  reviewed: false,
});
