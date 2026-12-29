import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_LEVER } from '../../curriculum.js';
import { weight } from '../weight/weight.js';

/**
 * A rigid board on n equal supports (each pressed down as far as the board goes down there): the force on the support at
 * x (from the middle of the supports), the weight P standing at e — the forces add up to P, their moments to P·e:
 * F = P/n + P·e·x/Σx². Below zero — the board would lift off that support.
 */
export const supportForce = (weight: number, n: number, at: number, x: number, sumX2: number): number => weight / n + (sumX2 > 0 ? (weight * at * x) / sumX2 : 0);

export default defineFormula({
  id: 'mechanics.support-force',
  law: 'lever',
  title: msg('formula-mechanics-support-force'),
  latex: 'F_i = \\dfrac{P}{n} + \\dfrac{P \\cdot e \\cdot x_i}{\\Sigma x^2}',
  plain: 'F_i = P/n + P·e·x_i / Σx²',
  argSymbols: ['P', 'n', 'e', 'x_i', 'Σx²'],
  resultSymbol: 'F_i',
  variables: {
    F_i: { name: msg('formula-mechanics-support-force-f-name'), unit: 'N' },
    P: { name: msg('formula-mechanics-weight-p-name'), unit: 'N' },
    n: { name: msg('formula-mechanics-support-force-n-name'), unit: '' },
    e: { name: msg('formula-mechanics-support-force-e-name'), unit: 'm' },
    x_i: { name: msg('formula-mechanics-support-force-x-name'), unit: 'm' },
    'Σx²': { name: msg('formula-mechanics-support-force-sum-name'), unit: 'm²' },
  },
  curriculum: UA_LEVER,
  beyondCurriculum: msg('formula-mechanics-support-force-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-support-force-explanation-novice'),
    school: msg('formula-mechanics-support-force-explanation-school'),
  },
  compute: supportForce,
  examples: [{ args: [294.3, 8, 0.45, 0.45, 0.9], expected: 103.005, note: '30 kg on a board over 8 cups in 2 rows of 4, 30 cm apart, standing over the end row' }],
  textSource: 'spark',
  reviewed: false,
});
