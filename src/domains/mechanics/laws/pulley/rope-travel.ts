import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_SIMPLE_MACHINES } from '../../curriculum.js';

/** The rope pulled to lift the load by h: every supporting section shortens by h, so s = n·h. */
export const ropeTravel = (height: number, ropes: number): number => height * ropes;

export default defineFormula({
  id: 'mechanics.rope-travel',
  law: 'pulley',
  title: msg('formula-mechanics-rope-travel'),
  latex: 's = n h',
  plain: 's = n·h',
  argSymbols: ['h', 'n'],
  resultSymbol: 's',
  variables: {
    'h': { name: msg('formula-mechanics-rope-travel-h-name'), unit: 'm' },
    'n': { name: msg('formula-mechanics-rope-travel-n-name'), unit: '' },
    's': { name: msg('formula-mechanics-rope-travel-s-name'), unit: 'm' },
  },
  curriculum: UA_SIMPLE_MACHINES,
  explanation: {
    novice: msg('formula-mechanics-rope-travel-explanation-novice'),
    school: msg('formula-mechanics-rope-travel-explanation-school'),
  },
  compute: ropeTravel,
  examples: [{ args: [0.5, 2], expected: 1, note: 'a movable pulley: two sections, the load lifted by half a metre' }],
  textSource: 'spark',
  reviewed: false,
});
