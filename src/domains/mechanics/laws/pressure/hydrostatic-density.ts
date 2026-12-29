import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_HYDROSTATIC } from '../../curriculum.js';

/** Density of a liquid (or of air) from its pressure at a depth: ρ = p / (g·h), the hydrostatic pressure read backwards. */
export const hydrostaticDensity = (pressure: number, g: number, depth: number): number => pressure / (g * depth);

export default defineFormula({
  id: 'mechanics.hydrostatic-density',
  law: 'pressure',
  title: msg('formula-mechanics-hydrostatic-density'),
  latex: '\\rho = \\dfrac{p}{g h}',
  plain: 'ρ = p / (g·h)',
  argSymbols: ['p', 'g', 'h'],
  resultSymbol: 'ρ',
  variables: {
    'p': { name: msg('formula-mechanics-hydrostatic-pressure-p-name'), unit: 'Pa' },
    'g': { name: msg('formula-mechanics-weight-g-name'), unit: 'N/kg' },
    'h': { name: msg('formula-mechanics-hydrostatic-pressure-h-name'), unit: 'm' },
    'ρ': { name: msg('formula-mechanics-buoyant-force-variables-name'), unit: 'kg/m³' },
  },
  curriculum: UA_HYDROSTATIC,
  explanation: {
    novice: msg('formula-mechanics-hydrostatic-density-explanation-novice'),
    school: msg('formula-mechanics-hydrostatic-density-explanation-school'),
  },
  compute: hydrostaticDensity,
  examples: [{ args: [980, 9.81, 0.1], expected: 998.9806320081549, note: '980 Pa at 10 cm: the liquid’s density, kg/m³' }],
  textSource: 'spark',
  reviewed: false,
});
