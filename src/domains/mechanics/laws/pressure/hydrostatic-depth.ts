import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_HYDROSTATIC } from '../../curriculum.js';

/** How high a column of liquid a pressure holds: h = p / (ρ·g) — a manometer’s Δh, the water a vessel’s bottom feels. */
export const hydrostaticDepth = (pressure: number, density: number, g: number): number => pressure / (density * g);

export default defineFormula({
  id: 'mechanics.hydrostatic-depth',
  law: 'pressure',
  title: msg('formula-mechanics-hydrostatic-depth'),
  latex: 'h = \\dfrac{p}{\\rho g}',
  plain: 'h = p / (ρ·g)',
  argSymbols: ['p', 'ρ', 'g'],
  resultSymbol: 'h',
  variables: {
    'p': { name: msg('formula-mechanics-hydrostatic-pressure-p-name'), unit: 'Pa' },
    'ρ': { name: msg('formula-mechanics-buoyant-force-variables-name'), unit: 'kg/m³' },
    'g': { name: msg('formula-mechanics-weight-g-name'), unit: 'N/kg' },
    'h': { name: msg('formula-mechanics-hydrostatic-depth-h-name'), unit: 'm' },
  },
  curriculum: UA_HYDROSTATIC,
  explanation: {
    novice: msg('formula-mechanics-hydrostatic-depth-explanation-novice'),
    school: msg('formula-mechanics-hydrostatic-depth-explanation-school'),
  },
  compute: hydrostaticDepth,
  examples: [{ args: [980, 1000, 9.81], expected: 0.0998980632008155, note: '980 Pa in a water manometer, m' }],
  textSource: 'spark',
  reviewed: false,
});
