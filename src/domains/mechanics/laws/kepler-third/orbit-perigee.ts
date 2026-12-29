import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** The nearest point of an orbit to the centre: r_min = p / (1 + e) (p the orbit’s parameter, e its eccentricity). */
export const orbitPerigee = (semiLatus: number, eccentricity: number): number => semiLatus / (1 + eccentricity);

export default defineFormula({
  id: 'mechanics.orbit-perigee',
  law: 'kepler-third',
  title: msg('formula-mechanics-orbit-perigee'),
  latex: 'r_{min} = \\dfrac{p}{1 + e}',
  plain: 'r_min = p / (1 + e)',
  argSymbols: ['p', 'e'],
  resultSymbol: 'r_min',
  variables: {
    'p': { name: msg('formula-mechanics-orbit-perigee-p-name'), unit: 'm' },
    'e': { name: msg('formula-mechanics-orbit-perigee-e-name'), unit: '' },
    'r_min': { name: msg('formula-mechanics-orbit-perigee-r-name'), unit: 'm' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-orbit-perigee-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-orbit-perigee-explanation-novice'),
    school: msg('formula-mechanics-orbit-perigee-explanation-school'),
  },
  compute: orbitPerigee,
  examples: [{ args: [5000000, 0.25], expected: 4000000, note: 'p = 5000 km, e = 0.25, m' }],
  textSource: 'spark',
  reviewed: false,
});
