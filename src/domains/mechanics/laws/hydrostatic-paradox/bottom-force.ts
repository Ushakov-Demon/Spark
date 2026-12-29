import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_PARADOX } from '../../curriculum.js';
import { density } from '../density/density.js';

/** The force of a liquid on a flat bottom: its pressure there over the bottom's area, F = ρ·g·h·S — whatever the vessel's shape. */
export const bottomForce = (density: number, g: number, depth: number, area: number): number => density * g * depth * area;

export default defineFormula({
  id: 'mechanics.bottom-force',
  law: 'hydrostatic-paradox',
  title: msg('formula-mechanics-bottom-force'),
  latex: 'F = \\rho\\,g\\,h\\,S',
  plain: 'F = ρ·g·h·S',
  argSymbols: ['ρ', 'g', 'h', 'S'],
  resultSymbol: 'F',
  variables: {
    F: { name: msg('formula-mechanics-bottom-force-f-name'), unit: 'N' },
    'ρ': { name: msg('formula-mechanics-bottom-force-variables-name'), unit: 'kg/m³' },
    g: { name: msg('formula-mechanics-bottom-force-g-name'), unit: 'm/s²' },
    h: { name: msg('formula-mechanics-bottom-force-h-name'), unit: 'm' },
    S: { name: msg('formula-mechanics-bottom-force-s-name'), unit: 'm²' },
  },
  curriculum: UA_PARADOX,
  explanation: {
    novice: msg('formula-mechanics-bottom-force-explanation-novice'),
    school: msg('formula-mechanics-bottom-force-explanation-school'),
  },
  compute: bottomForce,
  examples: [{ args: [1000, 9.81, 0.1, 1.2566e-3], expected: 1.2327, note: '10 cm of water over a 4 cm bottom' }],
  textSource: 'spark',
  reviewed: false,
});
