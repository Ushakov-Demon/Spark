import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_PASCAL } from '../../curriculum.js';

/** A hydraulic machine: the same pressure under both pistons, F₂ = F₁·S₂ / S₁. */
export const hydraulicForce = (f1: number, s1: number, s2: number): number => (f1 * s2) / s1;

export default defineFormula({
  id: 'mechanics.hydraulic',
  law: 'pascal',
  title: msg('formula-mechanics-hydraulic'),
  latex: '\\dfrac{F_2}{F_1} = \\dfrac{S_2}{S_1}',
  plain: 'F₂ / F₁ = S₂ / S₁',
  argSymbols: ['F₁', 'S₁', 'S₂'],
  resultSymbol: 'F₂',
  variables: {
    'F₂': { name: msg('formula-mechanics-hydraulic-f-name'), unit: 'N' },
    'F₁': { name: msg('formula-mechanics-hydraulic-f-name-2'), unit: 'N' },
    'S₁': { name: msg('formula-mechanics-hydraulic-s-name'), unit: 'm²' },
    'S₂': { name: msg('formula-mechanics-hydraulic-s-name-2'), unit: 'm²' },
  },
  curriculum: UA_PASCAL,
  explanation: {
    novice: msg('formula-mechanics-hydraulic-explanation-novice'),
    school: msg('formula-mechanics-hydraulic-explanation-school'),
  },
  compute: hydraulicForce,
  examples: [{ args: [0.84, 1.131e-4, 5.309e-4], expected: 3.9431, note: '0.84 N on a 12 mm piston, a 26 mm one' }],
  textSource: 'spark',
  reviewed: false,
});
