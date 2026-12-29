import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_CONNECTIONS } from '../../curriculum.js';

/** Two conductors in parallel: the same voltage, the currents add up, I = I₁ + I₂ (and 1/R = 1/R₁ + 1/R₂). */
export const parallelCurrent = (i1: number, i2: number): number => i1 + i2;

export default defineFormula({
  id: 'electrical.parallel-current',
  law: 'parallel',
  title: msg('formula-electrical-parallel-current'),
  latex: 'I = I_1 + I_2',
  plain: 'I = I₁ + I₂',
  argSymbols: ['I₁', 'I₂'],
  resultSymbol: 'I',
  variables: {
    I: { name: msg('formula-electrical-parallel-current-i-name'), unit: 'A' },
    'I₁': { name: msg('formula-electrical-parallel-current-i-name-2'), unit: 'A' },
    'I₂': { name: msg('formula-electrical-parallel-current-i-name-3'), unit: 'A' },
  },
  curriculum: UA_CONNECTIONS,
  explanation: {
    novice: msg('formula-electrical-parallel-current-explanation-novice'),
    school: msg('formula-electrical-parallel-current-explanation-school'),
  },
  compute: parallelCurrent,
  examples: [{ args: [0.95, 0.5], expected: 1.45, note: '0.95 A and 0.5 A' }],
  textSource: 'spark',
  reviewed: false,
});
