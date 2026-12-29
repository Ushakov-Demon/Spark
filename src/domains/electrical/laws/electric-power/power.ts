import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_POWER } from '../../curriculum.js';

export const electricPower = (voltage: number, current: number): number => voltage * current;

export default defineFormula({
  id: 'electrical.power',
  law: 'electric-power',
  title: msg('formula-electrical-power'),
  latex: 'P = U \\cdot I',
  plain: 'P = U · I',
  argSymbols: ['U', 'I'],
  resultSymbol: 'P',
  variables: {
    P: { name: msg('formula-electrical-power-p-name'), unit: 'W' },
    U: { name: msg('formula-electrical-power-u-name'), unit: 'V' },
    I: { name: msg('formula-electrical-power-i-name'), unit: 'A' },
  },
  curriculum: UA_POWER,
  explanation: {
    novice: msg('formula-electrical-power-explanation-novice'),
    school: msg('formula-electrical-power-explanation-school'),
  },
  compute: electricPower,
  examples: [{ args: [3, 0.6], expected: 1.8, note: '3 V and 0.6 A' }],
  textSource: 'spark',
  reviewed: false,
});
