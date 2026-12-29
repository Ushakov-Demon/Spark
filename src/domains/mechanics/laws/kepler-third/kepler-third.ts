import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_PLANETS } from '../../curriculum.js';
import { period } from '../period/period.js';

/** Kepler's T²/a³: the period and the distance in the Earth's years and distances. */
export const keplerConstant = (period: number, distance: number): number => (period * period) / (distance * distance * distance);

export default defineFormula({
  id: 'mechanics.kepler-third',
  law: 'kepler-third',
  title: msg('formula-mechanics-kepler-third'),
  latex: 'T^2 / a^3 = \\text{const}',
  plain: 'T² / a³ = const',
  argSymbols: ['T', 'a'],
  resultSymbol: 'T²/a³',
  variables: {
    'T²/a³': { name: msg('formula-mechanics-kepler-third-ta-name'), unit: '' },
    T: { name: msg('formula-mechanics-kepler-third-t-name'), unit: '' },
    a: { name: msg('formula-mechanics-kepler-third-a-name'), unit: '' },
  },
  curriculum: UA_PLANETS,
  explanation: {
    novice: msg('formula-mechanics-kepler-third-explanation-novice'),
    school: msg('formula-mechanics-kepler-third-explanation-school'),
  },
  compute: keplerConstant,
  examples: [{ args: [11.86, 5.204], expected: 0.9976, note: 'Jupiter' }],
  textSource: 'spark',
  reviewed: false,
});
