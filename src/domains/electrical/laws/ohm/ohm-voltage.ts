import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_OHM } from '../../curriculum.js';

/** The voltage across a part of a circuit with a current through it, V — U = I·R (Ohm's law turned round). */
export const ohmVoltage = (current: number, resistance: number): number => current * resistance;

export default defineFormula({
  id: 'electrical.ohm-voltage',
  law: 'ohm',
  title: msg('formula-electrical-ohm-voltage'),
  latex: 'U = I R',
  plain: 'U = I · R',
  argSymbols: ['I', 'R'],
  resultSymbol: 'U',
  variables: {
    'I': { name: msg('formula-electrical-ohm-voltage-i-name'), unit: 'A' },
    'R': { name: msg('formula-electrical-ohm-voltage-r-name'), unit: 'Ω' },
    'U': { name: msg('formula-electrical-ohm-voltage-u-name'), unit: 'V' },
  },
  curriculum: UA_OHM,
  explanation: {
    novice: msg('formula-electrical-ohm-voltage-explanation-novice'),
    school: msg('formula-electrical-ohm-voltage-explanation-school'),
  },
  compute: ohmVoltage,
  examples: [{ args: [0.75, 4], expected: 3, note: '0.75 A through a 4 Ω resistor' }],
  textSource: 'spark',
  reviewed: false,
});
