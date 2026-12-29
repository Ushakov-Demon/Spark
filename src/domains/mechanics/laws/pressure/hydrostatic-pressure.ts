import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_HYDROSTATIC } from '../../curriculum.js';
import { density } from '../density/density.js';

/** The pressure of a liquid at a depth h: the weight of the column above each square metre, p = ρ·g·h. */
export const hydrostaticPressure = (density: number, g: number, depth: number): number => density * g * depth;

export default defineFormula({
  id: 'mechanics.hydrostatic-pressure',
  law: 'pressure',
  title: msg('formula-mechanics-hydrostatic-pressure'),
  latex: 'p = \\rho\\,g\\,h',
  plain: 'p = ρ·g·h',
  argSymbols: ['ρ', 'g', 'h'],
  resultSymbol: 'p',
  variables: {
    p: { name: msg('formula-mechanics-hydrostatic-pressure-p-name'), unit: 'Pa' },
    ρ: { name: msg('formula-mechanics-buoyant-force-variables-name'), unit: 'kg/m³' },
    g: { name: msg('formula-mechanics-weight-g-name'), unit: 'N/kg' },
    h: { name: msg('formula-mechanics-hydrostatic-pressure-h-name'), unit: 'm', meaning: { school: msg('formula-mechanics-hydrostatic-pressure-meaning-school') } },
  },
  curriculum: UA_HYDROSTATIC,
  explanation: {
    novice: msg('formula-mechanics-hydrostatic-pressure-explanation-novice'),
    school: msg('formula-mechanics-hydrostatic-pressure-explanation-school'),
  },
  compute: hydrostaticPressure,
  examples: [{ args: [997.05, 9.81, 0.09], expected: 880.39515, note: 'water, 9 cm deep' }],
  textSource: 'spark',
  reviewed: false,
});
