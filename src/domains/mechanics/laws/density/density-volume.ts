import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_DENSITY } from '../../curriculum.js';

/** Volume of a body (or of the liquid it pushes aside) from its mass and density: V = m / ρ. */
export const densityVolume = (mass: number, density: number): number => mass / density;

export default defineFormula({
  id: 'mechanics.density-volume',
  law: 'density',
  title: msg('formula-mechanics-density-volume'),
  latex: 'V = \\dfrac{m}{\\rho}',
  plain: 'V = m / ρ',
  argSymbols: ['m', 'ρ'],
  resultSymbol: 'V',
  variables: {
    'm': { name: msg('formula-mechanics-density-m-name'), unit: 'kg' },
    'ρ': { name: msg('formula-mechanics-density-variables-name'), unit: 'kg/m³' },
    'V': { name: msg('formula-mechanics-density-v-name'), unit: 'm³' },
  },
  curriculum: UA_DENSITY,
  explanation: {
    novice: msg('formula-mechanics-density-volume-explanation-novice'),
    school: msg('formula-mechanics-density-volume-explanation-school'),
  },
  compute: densityVolume,
  examples: [{ args: [0.162, 1000], expected: 0.000162, note: '162 g of water pushed aside, m³' }],
  textSource: 'spark',
  reviewed: false,
});
