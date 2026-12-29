import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_OHM } from '../../curriculum.js';

/** Ohm's law for a part of a circuit: the current through it, A — I = U / R. */
export const ohmCurrent = (voltage: number, resistance: number): number => voltage / resistance;

export default defineFormula({
  id: 'electrical.ohm-current',
  law: 'ohm',
  title: msg('formula-electrical-ohm-current'),
  latex: 'I = \\dfrac{U}{R}',
  plain: 'I = U / R',
  argSymbols: ['U', 'R'],
  resultSymbol: 'I',
  variables: {
    'U': { name: msg('formula-electrical-ohm-current-u-name'), unit: 'V' },
    'R': { name: msg('formula-electrical-ohm-current-r-name'), unit: 'Ω' },
    'I': { name: msg('formula-electrical-ohm-current-i-name'), unit: 'A' },
  },
  curriculum: UA_OHM,
  explanation: {
    novice: msg('formula-electrical-ohm-current-explanation-novice'),
    school: msg('formula-electrical-ohm-current-explanation-school'),
  },
  compute: ohmCurrent,
  examples: [{ args: [4.5, 2], expected: 2.25, note: 'a 4.5 V battery across a 2 Ω resistor' }],
  textSource: 'spark',
  reviewed: false,
});
