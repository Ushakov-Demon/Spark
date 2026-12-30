import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_ARCHIMEDES } from '../../curriculum.js';

/** The volume under the liquid from the buoyant force: V = F_A / (ρ_liquid·g), Archimedes read backwards. */
export const buoyantVolume = (buoyantForce: number, liquidDensity: number, g: number): number => buoyantForce / (liquidDensity * g);

export default defineFormula({
  id: 'mechanics.buoyant-volume',
  law: 'archimedes',
  title: msg('formula-mechanics-buoyant-volume'),
  latex: 'V = \\dfrac{F_A}{\\rho_{р} \\cdot g}',
  plain: 'V = F_A / (ρ_рідини · g)',
  argSymbols: ['F_A', 'ρ', 'g'],
  resultSymbol: 'V',
  variables: {
    F_A: { name: msg('formula-mechanics-buoyant-force-f-a-name'), unit: 'N' },
    ρ: { name: msg('formula-mechanics-buoyant-force-variables-name'), unit: 'kg/m³' },
    g: { name: msg('formula-mechanics-weight-g-name'), unit: 'N/kg' },
    V: { name: msg('formula-mechanics-buoyant-force-v-name'), unit: 'm³' },
  },
  curriculum: UA_ARCHIMEDES,
  explanation: {
    novice: msg('formula-mechanics-buoyant-volume-explanation-novice'),
    school: msg('formula-mechanics-buoyant-volume-explanation-school'),
  },
  compute: buoyantVolume,
  examples: [{ args: [1.4, 1000, 9.81], expected: 0.00014271151885830784, note: '1.4 N of buoyant force in water, m³' }],
  textSource: 'spark',
  reviewed: false,
});
