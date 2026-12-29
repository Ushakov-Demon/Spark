import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_LIFT } from '../../curriculum.js';

/**
 * The lifting force of a balloon (of a body lighter than the air about it): the air's buoyant force on its volume less
 * the weight of its gas and its shell, F = (ρ_air − ρ_gas)·g·V − m_shell·g. Below zero — it does not rise.
 */
export const liftingForce = (airDensity: number, gasDensity: number, g: number, volume: number, shellMass: number): number => (airDensity - gasDensity) * g * volume - shellMass * g;

export default defineFormula({
  id: 'mechanics.lifting-force',
  law: 'archimedes',
  title: msg('formula-mechanics-lifting-force'),
  latex: 'F = (\\rho_\\text{пов} - \\rho_\\text{г})\\, g V - m_\\text{об} g',
  plain: 'F = (ρ_пов − ρ_г)·g·V − m_об·g',
  argSymbols: ['ρ_пов', 'ρ_г', 'g', 'V', 'm_об'],
  resultSymbol: 'F',
  variables: {
    F: { name: msg('formula-mechanics-lifting-force-f-name'), unit: 'N' },
    'ρ_пов': { name: msg('formula-mechanics-lifting-force-variables-name'), unit: 'kg/m³' },
    'ρ_г': { name: msg('formula-mechanics-lifting-force-variables-name-2'), unit: 'kg/m³' },
    g: { name: msg('formula-mechanics-weight-g-name'), unit: 'm/s²' },
    V: { name: msg('formula-mechanics-lifting-force-v-name'), unit: 'm³' },
    'm_об': { name: msg('formula-mechanics-lifting-force-m-name'), unit: 'kg' },
  },
  curriculum: UA_LIFT,
  explanation: {
    novice: msg('formula-mechanics-lifting-force-explanation-novice'),
    school: msg('formula-mechanics-lifting-force-explanation-school'),
  },
  compute: liftingForce,
  examples: [{ args: [1.2041, 0.1664, 9.80665, 0.014137, 0.003], expected: 0.1144, note: 'a 30 cm helium balloon, a 3 g shell' }],
  textSource: 'spark',
  reviewed: false,
});
