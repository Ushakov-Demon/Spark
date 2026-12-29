import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_JOULE } from '../../curriculum.js';

/** Joule–Lenz: heat released per second in the liquid, P = I²·R. */
export const joulePower = (current: number, resistance: number): number => current * current * resistance;

export default defineFormula({
  id: 'electrical.joule-power',
  law: 'joule-lenz',
  title: msg('formula-electrical-joule-power'),
  latex: 'P = I^2 \\cdot R',
  plain: 'P = I² · R',
  argSymbols: ['I', 'R'],
  resultSymbol: 'P',
  variables: {
    P: { name: msg('formula-electrical-joule-power-p-name'), unit: 'W' },
    I: { name: msg('formula-electrical-cell-current-i-name'), unit: 'A' },
    R: { name: msg('formula-electrical-cell-resistance-r-name'), unit: 'Ω' },
  },
  curriculum: UA_JOULE,
  explanation: {
    novice: msg('formula-electrical-joule-power-explanation-novice'),
    school: msg('formula-electrical-joule-power-explanation-school'),
  },
  compute: joulePower,
  examples: [{ args: [1.635, 6], expected: 16.03935, note: 'Струм 1,635 А через морську воду з опором 6 Ом' }],
  textSource: 'spark',
  reviewed: false,
});
