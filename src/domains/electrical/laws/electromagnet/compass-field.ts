import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_ELECTROMAGNET } from '../../curriculum.js';

/** Power of a consumer: the voltage across it times the current through it, P = U · I. */
/** A field across the Earth's horizontal one, from the compass needle's turn: B = B_Earth·tg θ (θ in degrees). */
export const fieldFromCompass = (earth: number, degrees: number): number => earth * Math.tan((degrees * Math.PI) / 180);

export default defineFormula({
  id: 'electrical.compass-field',
  law: 'electromagnet',
  title: msg('formula-electrical-compass-field'),
  latex: 'B = B_{\\text{З}}\\,\\operatorname{tg}\\theta',
  plain: 'B = B_З·tg θ',
  argSymbols: ['B_З', 'θ'],
  resultSymbol: 'B',
  variables: {
    B: { name: msg('formula-electrical-compass-field-b-name'), unit: 'T' },
    'B_З': { name: msg('formula-electrical-compass-field-b-name-2'), unit: 'T' },
    'θ': { name: msg('formula-electrical-compass-field-variables-name'), unit: '°' },
  },
  curriculum: UA_ELECTROMAGNET,
  explanation: {
    novice: msg('formula-electrical-compass-field-explanation-novice'),
    school: msg('formula-electrical-compass-field-explanation-school'),
  },
  compute: fieldFromCompass,
  examples: [{ args: [19.4e-6, 32], expected: 12.123e-6, note: 'the needle turned 32° in Kyiv' }],
  textSource: 'spark',
  reviewed: false,
});
