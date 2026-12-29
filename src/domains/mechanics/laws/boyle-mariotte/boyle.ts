import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_DIVER } from '../../curriculum.js';

/** Boyle–Mariotte: a gas kept at one temperature — its pressure times its volume stays the same, p₁·V₁ = p₂·V₂, so V₂ = V₁·p₁ / p₂. */
export const isothermalVolume = (volume: number, p1: number, p2: number): number => (volume * p1) / p2;

export default defineFormula({
  id: 'mechanics.boyle',
  law: 'boyle-mariotte',
  title: msg('formula-mechanics-boyle'),
  latex: 'V_2 = V_1 \\cdot \\dfrac{p_1}{p_2}',
  plain: 'V₂ = V₁ · p₁ / p₂',
  argSymbols: ['V₁', 'p₁', 'p₂'],
  resultSymbol: 'V₂',
  variables: {
    'V₂': { name: msg('formula-mechanics-boyle-v-name'), unit: 'm³' },
    'V₁': { name: msg('formula-mechanics-boyle-v-name-2'), unit: 'm³' },
    'p₁': { name: msg('formula-mechanics-boyle-p-name'), unit: 'Pa' },
    'p₂': { name: msg('formula-mechanics-boyle-p-name-2'), unit: 'Pa' },
  },
  curriculum: UA_DIVER,
  beyondCurriculum: msg('formula-mechanics-boyle-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-boyle-explanation-novice'),
    school: msg('formula-mechanics-boyle-explanation-school'),
  },
  compute: isothermalVolume,
  examples: [{ args: [1.38e-6, 101325, 116325], expected: 1.2020468e-6, note: 'the diver’s air, the bottle squeezed by 15 kPa' }],
  textSource: 'spark',
  reviewed: false,
});
