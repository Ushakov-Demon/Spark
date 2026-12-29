import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_OHM } from '../../curriculum.js';

/** Resistance of a conductor from what the voltmeter and the ammeter show: R = U / I (Ohm's law for a part of a circuit). */
export const resistanceFromReadings = (voltage: number, current: number): number => voltage / current;

export default defineFormula({
  id: 'electrical.ohm-resistance',
  law: 'ohm',
  title: msg('formula-electrical-ohm-resistance'),
  latex: 'R = \\dfrac{U}{I}',
  plain: 'R = U / I',
  argSymbols: ['U', 'I'],
  resultSymbol: 'R',
  variables: {
    R: { name: msg('formula-electrical-ohm-resistance-r-name'), unit: 'Ω' },
    U: { name: msg('formula-electrical-ohm-resistance-u-name'), unit: 'V', meaning: { school: msg('formula-electrical-ohm-resistance-meaning-school') } },
    I: { name: msg('formula-electrical-ohm-resistance-i-name'), unit: 'A', meaning: { school: msg('formula-electrical-ohm-resistance-meaning-school-2') } },
  },
  curriculum: UA_OHM,
  explanation: {
    novice: msg('formula-electrical-ohm-resistance-explanation-novice'),
    school: msg('formula-electrical-ohm-resistance-explanation-school'),
  },
  compute: resistanceFromReadings,
  examples: [{ args: [3, 0.6], expected: 5, note: '3 V and 0.6 A' }],
  textSource: 'spark',
  reviewed: false,
});
