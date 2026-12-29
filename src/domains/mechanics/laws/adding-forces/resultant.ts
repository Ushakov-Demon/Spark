import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_FORCES } from '../../curriculum.js';

/** Two forces along one line: the same way they add, R = F₁ + F₂; opposite ways — the larger less the smaller, R = F₁ − F₂. */
export const resultantSame = (f1: number, f2: number): number => f1 + f2;

export default defineFormula({
  id: 'mechanics.resultant',
  law: 'adding-forces',
  title: msg('formula-mechanics-resultant'),
  latex: 'R = F_1 + F_2',
  plain: 'R = F₁ + F₂',
  argSymbols: ['F₁', 'F₂'],
  resultSymbol: 'R',
  variables: {
    R: { name: msg('formula-mechanics-resultant-r-name'), unit: 'N' },
    'F₁': { name: msg('formula-mechanics-resultant-f-name'), unit: 'N' },
    'F₂': { name: msg('formula-mechanics-resultant-f-name-2'), unit: 'N' },
  },
  curriculum: UA_FORCES,
  explanation: {
    novice: msg('formula-mechanics-resultant-explanation-novice'),
    school: msg('formula-mechanics-resultant-explanation-school'),
  },
  compute: resultantSame,
  examples: [{ args: [3, 5], expected: 8, note: 'the textbook’s cart pulled by 3 N and 5 N the same way' }],
  textSource: 'spark',
  reviewed: false,
});
