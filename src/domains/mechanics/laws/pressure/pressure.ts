import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_PRESSURE } from '../../curriculum.js';

/** Pressure of a body on its support: p = F / S. */
export const pressure = (force: number, area: number): number => force / area;

export default defineFormula({
  id: 'mechanics.pressure',
  law: 'pressure',
  title: msg('formula-mechanics-pressure'),
  latex: 'p = \\dfrac{F}{S}',
  plain: 'p = F / S',
  argSymbols: ['F', 'S'],
  resultSymbol: 'p',
  variables: {
    p: { name: msg('formula-mechanics-pressure-p-name'), unit: 'Pa' },
    F: { name: msg('formula-mechanics-pressure-f-name'), unit: 'N', meaning: { school: msg('formula-mechanics-pressure-meaning-school') } },
    S: { name: msg('formula-mechanics-pressure-s-name'), unit: 'm²' },
  },
  curriculum: UA_PRESSURE,
  explanation: {
    novice: msg('formula-mechanics-pressure-explanation-novice'),
    school: msg('formula-mechanics-pressure-explanation-school'),
  },
  compute: pressure,
  examples: [{ args: [1.4, 0.0072], expected: 194.44444444444446, note: 'a 1.4 N block on a 12 × 6 cm face' }],
  textSource: 'spark',
  reviewed: false,
});
