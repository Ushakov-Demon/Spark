import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_HOOKE } from '../../curriculum.js';

/** A spring's (a band's) stiffness from the force and the extension it gives, N/m: k = F / x (Hooke's law turned round). */
export const stiffness = (force: number, extension: number): number => force / extension;

export default defineFormula({
  id: 'mechanics.stiffness',
  law: 'hooke',
  title: msg('formula-mechanics-stiffness'),
  latex: 'k = \\dfrac{F}{x}',
  plain: 'k = F / x',
  argSymbols: ['F', 'x'],
  resultSymbol: 'k',
  variables: {
    'F': { name: msg('formula-mechanics-stiffness-f-name'), unit: 'N' },
    'x': { name: msg('formula-mechanics-stiffness-x-name'), unit: 'm' },
    'k': { name: msg('formula-mechanics-stiffness-k-name'), unit: 'N/m' },
  },
  curriculum: UA_HOOKE,
  explanation: {
    novice: msg('formula-mechanics-stiffness-explanation-novice'),
    school: msg('formula-mechanics-stiffness-explanation-school'),
  },
  compute: stiffness,
  examples: [{ args: [2, 0.1], expected: 20, note: '2 N stretch a band by 10 cm' }],
  textSource: 'spark',
  reviewed: false,
});
