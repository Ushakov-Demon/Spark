import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_FORCES } from '../../curriculum.js';

export const resultantOpposite = (f1: number, f2: number): number => f1 - f2;

export default defineFormula({
  id: 'mechanics.resultant-opposite',
  law: 'adding-forces',
  title: msg('formula-mechanics-resultant-opposite'),
  latex: 'R = F_1 - F_2',
  plain: 'R = F₁ − F₂',
  argSymbols: ['F₁', 'F₂'],
  resultSymbol: 'R',
  variables: {
    R: { name: msg('formula-mechanics-resultant-r-name'), unit: 'N' },
    'F₁': { name: msg('formula-mechanics-resultant-opposite-f-name'), unit: 'N' },
    'F₂': { name: msg('formula-mechanics-resultant-opposite-f-name-2'), unit: 'N' },
  },
  curriculum: UA_FORCES,
  explanation: {
    novice: msg('formula-mechanics-resultant-opposite-explanation-novice'),
    school: msg('formula-mechanics-resultant-opposite-explanation-school'),
  },
  compute: resultantOpposite,
  examples: [{ args: [5, 3], expected: 2, note: 'the textbook’s cart pulled by 5 N and 3 N opposite ways' }],
  textSource: 'spark',
  reviewed: false,
});
