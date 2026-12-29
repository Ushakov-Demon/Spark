import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_DIVER } from '../../curriculum.js';

/** A gas's pressure after its volume changes at a constant temperature (Boyle–Mariotte), Pa: p₂ = p₁·V₁ / V₂. */
export const isothermalPressure = (p1: number, v1: number, v2: number): number => (p1 * v1) / v2;

export default defineFormula({
  id: 'mechanics.isothermal-pressure',
  law: 'boyle-mariotte',
  title: msg('formula-mechanics-isothermal-pressure'),
  latex: 'p_2 = p_1 \\cdot \\dfrac{V_1}{V_2}',
  plain: 'p₂ = p₁ · V₁ / V₂',
  argSymbols: ['p₁', 'V₁', 'V₂'],
  resultSymbol: 'p₂',
  variables: {
    'p₁': { name: msg('formula-mechanics-isothermal-pressure-p-1-name'), unit: 'Pa' },
    'V₁': { name: msg('formula-mechanics-isothermal-pressure-v-1-name'), unit: 'm³' },
    'V₂': { name: msg('formula-mechanics-isothermal-pressure-v-2-name'), unit: 'm³' },
    'p₂': { name: msg('formula-mechanics-isothermal-pressure-p-2-name'), unit: 'Pa' },
  },
  curriculum: UA_DIVER,
  beyondCurriculum: msg('formula-mechanics-isothermal-pressure-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-isothermal-pressure-explanation-novice'),
    school: msg('formula-mechanics-isothermal-pressure-explanation-school'),
  },
  compute: isothermalPressure,
  examples: [{ args: [101325, 1e-7, 1.1e-6], expected: 9211.363636363634, note: '0.1 mL of air in a shut syringe, the plunger pulled by 1 mL' }],
  textSource: 'spark',
  reviewed: false,
});
