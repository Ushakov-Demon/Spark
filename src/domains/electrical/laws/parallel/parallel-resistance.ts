import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_CONNECTIONS } from '../../curriculum.js';

/** Two resistors in parallel: the resistance of the pair, Ω — 1/R = 1/R₁ + 1/R₂, so R = R₁·R₂ / (R₁ + R₂). */
export const parallelResistance = (r1: number, r2: number): number => (r1 * r2) / (r1 + r2);

export default defineFormula({
  id: 'electrical.parallel-resistance',
  law: 'parallel',
  title: msg('formula-electrical-parallel-resistance'),
  latex: 'R = \\dfrac{R_1 R_2}{R_1 + R_2}',
  plain: 'R = R₁·R₂ / (R₁ + R₂)',
  argSymbols: ['R₁', 'R₂'],
  resultSymbol: 'R',
  variables: {
    'R₁': { name: msg('formula-electrical-parallel-resistance-r-1-name'), unit: 'Ω' },
    'R₂': { name: msg('formula-electrical-parallel-resistance-r-2-name'), unit: 'Ω' },
    'R': { name: msg('formula-electrical-parallel-resistance-r-name'), unit: 'Ω' },
  },
  curriculum: UA_CONNECTIONS,
  explanation: {
    novice: msg('formula-electrical-parallel-resistance-explanation-novice'),
    school: msg('formula-electrical-parallel-resistance-explanation-school'),
  },
  compute: parallelResistance,
  examples: [{ args: [2, 4], expected: 1.3333333333333333, note: 'the 2 Ω and 4 Ω resistors of the school set' }],
  textSource: 'spark',
  reviewed: false,
});
