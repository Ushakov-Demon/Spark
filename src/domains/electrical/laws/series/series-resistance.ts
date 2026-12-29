import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_CONNECTIONS } from '../../curriculum.js';

/** Two resistors in series: the resistance of the pair, Ω — R = R₁ + R₂ (one path, the current goes through both). */
export const seriesResistance = (r1: number, r2: number): number => r1 + r2;

export default defineFormula({
  id: 'electrical.series-resistance',
  law: 'series',
  title: msg('formula-electrical-series-resistance'),
  latex: 'R = R_1 + R_2',
  plain: 'R = R₁ + R₂',
  argSymbols: ['R₁', 'R₂'],
  resultSymbol: 'R',
  variables: {
    'R₁': { name: msg('formula-electrical-series-resistance-r-1-name'), unit: 'Ω' },
    'R₂': { name: msg('formula-electrical-series-resistance-r-2-name'), unit: 'Ω' },
    'R': { name: msg('formula-electrical-series-resistance-r-name'), unit: 'Ω' },
  },
  curriculum: UA_CONNECTIONS,
  explanation: {
    novice: msg('formula-electrical-series-resistance-explanation-novice'),
    school: msg('formula-electrical-series-resistance-explanation-school'),
  },
  compute: seriesResistance,
  examples: [{ args: [2, 4], expected: 6, note: 'the 2 Ω and 4 Ω resistors of the school set' }],
  textSource: 'spark',
  reviewed: false,
});
