import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_OHM } from '../../curriculum.js';

/** Ohm's law for the cell with a counter-voltage: I = (U − U_d) / (R + r); no current below U_d. */
export const cellCurrentOhm = (voltage: number, decomposition: number, resistance: number, internal: number): number =>
  Math.max(0, voltage - decomposition) / (resistance + internal);

export default defineFormula({
  id: 'electrical.cell-current',
  law: 'ohm',
  title: msg('formula-electrical-cell-current'),
  latex: 'I = \\frac{U - U_р}{R + r}',
  plain: 'I = (U − Uр) / (R + r)',
  argSymbols: ['U', 'Uр', 'R', 'r'],
  resultSymbol: 'I',
  variables: {
    I: { name: msg('formula-electrical-cell-current-i-name'), unit: 'A' },
    U: { name: msg('formula-electrical-cell-current-u-name'), unit: 'V' },
    Uр: {
      name: msg('formula-electrical-cell-current-u-name-2'),
      unit: 'V',
      meaning: { school: msg('formula-electrical-cell-current-meaning-school') },
    },
    R: { name: msg('formula-electrical-cell-current-r-name'), unit: 'Ω' },
    r: { name: msg('formula-electrical-cell-current-r-name-2'), unit: 'Ω' },
  },
  curriculum: UA_OHM,
  explanation: {
    novice: msg('formula-electrical-cell-current-explanation-novice'),
    school: msg('formula-electrical-cell-current-explanation-school'),
    expert: msg('formula-electrical-cell-current-explanation-expert'),
  },
  compute: cellCurrentOhm,
  examples: [{ args: [12, 2.19, 6, 0], expected: 1.635, note: '12 В на морську воду між пластинами (R = 6 Ом)' }],
  textSource: 'spark',
  reviewed: false,
});
