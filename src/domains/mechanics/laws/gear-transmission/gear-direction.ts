import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_GEARS } from '../../curriculum.js';

/**
 * A train of gears, each meshing with the next: which way the last one turns — 1, as the driver; −1, the other way. Each
 * mesh reverses the direction, so with an odd number of gears the last turns as the first. (Its turns — `gearTurns`: the
 * middle gears do not change them.)
 */
export const gearDirection = (gears: number): number => ((gears - 1) % 2 === 0 ? 1 : -1);

export default defineFormula({
  id: 'mechanics.gear-direction',
  law: 'gear-transmission',
  title: msg('formula-mechanics-gear-direction'),
  latex: '\\sigma = (-1)^{N-1}',
  plain: 'σ = (−1)^(N − 1)',
  argSymbols: ['N'],
  resultSymbol: 'σ',
  variables: {
    'N': { name: msg('formula-mechanics-gear-direction-n-name'), unit: '' },
    'σ': { name: msg('formula-mechanics-gear-direction-sigma-name'), unit: '' },
  },
  curriculum: UA_GEARS,
  explanation: {
    novice: msg('formula-mechanics-gear-direction-explanation-novice'),
    school: msg('formula-mechanics-gear-direction-explanation-school'),
  },
  compute: gearDirection,
  examples: [{ args: [3], expected: 1, note: 'three gears: the last turns as the first' }],
  textSource: 'spark',
  reviewed: false,
});
