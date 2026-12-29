import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_CONNECTIONS } from '../../curriculum.js';

/** Two conductors in series: the same current, the voltages add up, U = U₁ + U₂ (and R = R₁ + R₂). */
export const seriesVoltage = (u1: number, u2: number): number => u1 + u2;

export default defineFormula({
  id: 'electrical.series-voltage',
  law: 'series',
  title: msg('formula-electrical-series-voltage'),
  latex: 'U = U_1 + U_2',
  plain: 'U = U₁ + U₂',
  argSymbols: ['U₁', 'U₂'],
  resultSymbol: 'U',
  variables: {
    U: { name: msg('formula-electrical-series-voltage-u-name'), unit: 'V' },
    'U₁': { name: msg('formula-electrical-series-voltage-u-name-2'), unit: 'V' },
    'U₂': { name: msg('formula-electrical-series-voltage-u-name-3'), unit: 'V' },
  },
  curriculum: UA_CONNECTIONS,
  explanation: {
    novice: msg('formula-electrical-series-voltage-explanation-novice'),
    school: msg('formula-electrical-series-voltage-explanation-school'),
  },
  compute: seriesVoltage,
  examples: [{ args: [1.4, 2.6], expected: 4, note: '1.4 V and 2.6 V' }],
  textSource: 'spark',
  reviewed: false,
});
