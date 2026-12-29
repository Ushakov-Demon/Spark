import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_SUN_TIME } from '../../curriculum.js';

/** The latitude from the Sun's height at noon and its declination, degrees. */
export const noonLatitude = (height: number, declination: number): number => 90 - height + declination;

export default defineFormula({
  id: 'mechanics.noon-latitude',
  law: 'sun-and-time',
  title: msg('formula-mechanics-noon-latitude'),
  latex: '\\varphi = 90^\\circ - h + \\delta',
  plain: 'φ = 90° − h + δ',
  argSymbols: ['h', 'δ'],
  resultSymbol: 'φ',
  variables: {
    'φ': { name: msg('formula-mechanics-noon-latitude-variables-name'), unit: '°' },
    h: { name: msg('formula-mechanics-noon-latitude-h-name'), unit: '°' },
    'δ': { name: msg('formula-mechanics-noon-latitude-variables-name-2'), unit: '°' },
  },
  curriculum: UA_SUN_TIME,
  explanation: {
    novice: msg('formula-mechanics-noon-latitude-explanation-novice'),
    school: msg('formula-mechanics-noon-latitude-explanation-school'),
  },
  compute: noonLatitude,
  examples: [{ args: [39.1, -0.49], expected: 50.41, note: 'Kyiv at the March equinox' }],
  textSource: 'spark',
  reviewed: false,
});
