import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_GEARS } from '../../curriculum.js';

/** Two meshing gears: as many teeth pass the meeting point on each, so n₂ = n₁·z₁ / z₂ (turns, or turns a second). */
export const gearTurns = (turns: number, teethDriver: number, teethDriven: number): number => (turns * teethDriver) / teethDriven;

export default defineFormula({
  id: 'mechanics.gear-ratio',
  law: 'gear-transmission',
  title: msg('formula-mechanics-gear-ratio'),
  latex: 'n_2 = n_1 \\cdot \\dfrac{z_1}{z_2}',
  plain: 'n₂ = n₁ · z₁ / z₂',
  argSymbols: ['n₁', 'z₁', 'z₂'],
  resultSymbol: 'n₂',
  variables: {
    'n₂': { name: msg('formula-mechanics-gear-ratio-n-name'), unit: '1' },
    'n₁': { name: msg('formula-mechanics-gear-ratio-n-name-2'), unit: '1' },
    'z₁': { name: msg('formula-mechanics-gear-ratio-z-name'), unit: '1' },
    'z₂': { name: msg('formula-mechanics-gear-ratio-z-name-2'), unit: '1' },
  },
  curriculum: UA_GEARS,
  explanation: {
    novice: msg('formula-mechanics-gear-ratio-explanation-novice'),
    school: msg('formula-mechanics-gear-ratio-explanation-school'),
  },
  compute: gearTurns,
  examples: [{ args: [1, 24, 8], expected: 3, note: 'a 24-tooth gear turning an 8-tooth one' }],
  textSource: 'spark',
  reviewed: false,
});
