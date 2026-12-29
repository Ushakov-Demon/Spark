import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_WORK } from '../../curriculum.js';

/** How far a force does so much work, m: s = A / F — a store of energy spent against a steady resistance. */
export const workDistance = (work: number, force: number): number => work / force;

export default defineFormula({
  id: 'mechanics.work-distance',
  law: 'mechanical-work',
  title: msg('formula-mechanics-work-distance'),
  latex: 's = \\dfrac{A}{F}',
  plain: 's = A / F',
  argSymbols: ['A', 'F'],
  resultSymbol: 's',
  variables: {
    'A': { name: msg('formula-mechanics-work-distance-a-name'), unit: 'J' },
    'F': { name: msg('formula-mechanics-work-distance-f-name'), unit: 'N' },
    's': { name: msg('formula-mechanics-work-distance-s-name'), unit: 'm' },
  },
  curriculum: UA_WORK,
  explanation: {
    novice: msg('formula-mechanics-work-distance-explanation-novice'),
    school: msg('formula-mechanics-work-distance-explanation-school'),
  },
  compute: workDistance,
  examples: [{ args: [0.5, 0.2], expected: 2.5, note: 'half a joule spent against 0.2 N' }],
  textSource: 'spark',
  reviewed: false,
});
