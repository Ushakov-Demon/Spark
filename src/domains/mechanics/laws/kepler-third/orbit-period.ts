import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** The period of an orbit with semi-major axis a: T = 2π √(a³ / μ) (Kepler's third law). */
export const orbitPeriod = (mu: number, a: number): number => 2 * Math.PI * Math.sqrt((a * a * a) / mu);

export default defineFormula({
  id: 'mechanics.orbit-period',
  law: 'kepler-third',
  title: msg('formula-mechanics-orbit-period'),
  latex: 'T = 2\\pi \\sqrt{\\dfrac{a^3}{\\mu}}',
  plain: 'T = 2π √(a³ / μ)',
  argSymbols: ['μ', 'a'],
  resultSymbol: 'T',
  variables: {
    T: { name: msg('formula-mechanics-orbit-period-t-name'), unit: 's' },
    μ: { name: msg('formula-mechanics-orbit-period-mu-name'), unit: 'm³/s²' },
    a: { name: msg('formula-mechanics-orbit-period-a-name'), unit: 'm' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-orbit-period-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-orbit-period-explanation-novice'),
    school: msg('formula-mechanics-orbit-period-explanation-school'),
  },
  compute: orbitPeriod,
  examples: [{ args: [3.986004418e14, 6571000], expected: 5301.004602322611, note: 'round the Earth 200 km up' }],
  textSource: 'spark',
  reviewed: false,
});
