import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_DENSITY } from '../../curriculum.js';

/**
 * Pure formulas of 7th-grade mechanics: density, weight, Archimedes, floating; a spring (Hooke),
 * sliding friction, pressure on a support. Plain numbers in SI units.
 */

/** Density: ρ = m / V. */
export const density = (mass: number, volume: number): number => mass / volume;

export default defineFormula({
  id: 'mechanics.density',
  law: 'density',
  title: msg('formula-mechanics-density'),
  latex: '\\rho = \\dfrac{m}{V}',
  plain: 'ρ = m / V',
  argSymbols: ['m', 'V'],
  resultSymbol: 'ρ',
  variables: {
    ρ: { name: msg('formula-mechanics-density-variables-name'), unit: 'kg/m³' },
    m: { name: msg('formula-mechanics-density-m-name'), unit: 'kg' },
    V: { name: msg('formula-mechanics-density-v-name'), unit: 'm³', meaning: { school: msg('formula-mechanics-density-meaning-school') } },
  },
  curriculum: UA_DENSITY,
  explanation: {
    novice: msg('formula-mechanics-density-explanation-novice'),
    school: msg('formula-mechanics-density-explanation-school'),
  },
  compute: density,
  examples: [{ args: [0.157, 0.00002], expected: 7850, note: '157 g in 20 mL — steel or iron' }],
  textSource: 'spark',
  reviewed: false,
});
