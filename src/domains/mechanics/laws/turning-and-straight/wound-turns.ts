import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_WINCH } from '../../curriculum.js';

/** How many turns of a drum wind so much rope, the drum `diameter` across: each turn takes π·d, so n = l / (π·d). */
export const woundTurns = (diameter: number, length: number): number => length / (Math.PI * diameter);

export default defineFormula({
  id: 'mechanics.wound-turns',
  law: 'turning-and-straight',
  title: msg('formula-mechanics-wound-turns'),
  latex: 'n = \\dfrac{l}{\\pi d}',
  plain: 'n = l / (π·d)',
  argSymbols: ['d', 'l'],
  resultSymbol: 'n',
  variables: {
    'd': { name: msg('formula-mechanics-wound-turns-d-name'), unit: 'm' },
    'l': { name: msg('formula-mechanics-wound-turns-l-name'), unit: 'm' },
    'n': { name: msg('formula-mechanics-wound-turns-n-name'), unit: '' },
  },
  curriculum: UA_WINCH,
  explanation: {
    novice: msg('formula-mechanics-wound-turns-explanation-novice'),
    school: msg('formula-mechanics-wound-turns-explanation-school'),
  },
  compute: woundTurns,
  examples: [{ args: [0.03, 0.5], expected: 5.305164769729845, note: 'half a metre of rope on a 3 cm drum' }],
  textSource: 'spark',
  reviewed: false,
});
