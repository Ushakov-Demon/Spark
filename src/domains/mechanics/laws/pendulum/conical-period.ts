import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';

/** A body on a thread going round a horizontal circle (a conical pendulum): T = 2π·√(L·cos θ / g), sin θ = r / L. */
export const conicalPeriod = (threadLength: number, radius: number, g: number): number => 2 * Math.PI * Math.sqrt((threadLength * Math.sqrt(1 - (radius / threadLength) ** 2)) / g);

export default defineFormula({
  id: 'mechanics.conical-period',
  law: 'pendulum',
  title: msg('formula-mechanics-conical-period'),
  latex: 'T = 2\\pi \\sqrt{\\dfrac{\\sqrt{L^2 - r^2}}{g}}',
  plain: 'T = 2π·√(√(L² − r²) / g)',
  argSymbols: ['L', 'r', 'g'],
  resultSymbol: 'T',
  variables: {
    'L': { name: msg('formula-mechanics-conical-period-l-name'), unit: 'm' },
    'r': { name: msg('formula-mechanics-conical-period-r-name'), unit: 'm' },
    'g': { name: msg('formula-mechanics-conical-period-g-name'), unit: 'N/kg' },
    'T': { name: msg('formula-mechanics-conical-period-t-name'), unit: 's' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-conical-period-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-conical-period-explanation-novice'),
    school: msg('formula-mechanics-conical-period-explanation-school'),
  },
  compute: conicalPeriod,
  examples: [{ args: [1, 0.3, 9.80665], expected: 1.9596561673881532, note: 'a metre of thread, a circle of 30 cm' }],
  textSource: 'spark',
  reviewed: false,
});
