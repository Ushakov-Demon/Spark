import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_ARCHIMEDES } from '../../curriculum.js';

/** Archimedes: the buoyant force equals the weight of the liquid displaced, F = ρ_liquid·g·V_submerged. */
export const buoyantForce = (liquidDensity: number, g: number, submergedVolume: number): number => liquidDensity * g * submergedVolume;

export default defineFormula({
  id: 'mechanics.buoyant-force',
  law: 'archimedes',
  title: msg('formula-mechanics-buoyant-force'),
  latex: 'F_A = \\rho_{р} \\cdot g \\cdot V_{зан}',
  plain: 'F_A = ρ_рідини · g · V_зануреної частини',
  argSymbols: ['ρ', 'g', 'V'],
  resultSymbol: 'F_A',
  variables: {
    F_A: { name: msg('formula-mechanics-buoyant-force-f-a-name'), unit: 'N' },
    ρ: { name: msg('formula-mechanics-buoyant-force-variables-name'), unit: 'kg/m³' },
    g: { name: msg('formula-mechanics-weight-g-name'), unit: 'N/kg' },
    V: { name: msg('formula-mechanics-buoyant-force-v-name'), unit: 'm³' },
  },
  curriculum: UA_ARCHIMEDES,
  explanation: {
    novice: msg('formula-mechanics-buoyant-force-explanation-novice'),
    school: msg('formula-mechanics-buoyant-force-explanation-school'),
  },
  compute: buoyantForce,
  examples: [{ args: [1000, 9.80665, 0.00002], expected: 0.196133, note: '20 mL fully in water' }],
  textSource: 'spark',
  reviewed: false,
});
