import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_DENSITY } from '../../curriculum.js';

/** The mass of so much of a substance, kg: m = ρ·V — the density turned round. */
export const densityMass = (density: number, volume: number): number => density * volume;

export default defineFormula({
  id: 'mechanics.density-mass',
  law: 'density',
  title: msg('formula-mechanics-density-mass'),
  latex: 'm = \\rho V',
  plain: 'm = ρ · V',
  argSymbols: ['ρ', 'V'],
  resultSymbol: 'm',
  variables: {
    'ρ': { name: msg('formula-mechanics-density-mass-rho-name'), unit: 'kg/m³' },
    'V': { name: msg('formula-mechanics-density-mass-v-name'), unit: 'm³' },
    'm': { name: msg('formula-mechanics-density-mass-m-name'), unit: 'kg' },
  },
  curriculum: UA_DENSITY,
  explanation: {
    novice: msg('formula-mechanics-density-mass-explanation-novice'),
    school: msg('formula-mechanics-density-mass-explanation-school'),
  },
  compute: densityMass,
  examples: [{ args: [997, 0.0001], expected: 0.09970000000000001, note: '100 mL of water' }],
  textSource: 'spark',
  reviewed: false,
});
