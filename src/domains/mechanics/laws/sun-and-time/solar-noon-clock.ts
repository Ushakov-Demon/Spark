import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_SUN_TIME } from '../../curriculum.js';

/** True (solar) noon by the clock, minutes from midnight: t = 720 − 4·λ − E + 60·zone (NOAA's solar noon in the zone's time). */
export const solarNoonClock = (longitude: number, equation: number, zone: number): number => 720 - 4 * longitude - equation + 60 * zone;

export default defineFormula({
  id: 'mechanics.solar-noon-clock',
  law: 'sun-and-time',
  title: msg('formula-mechanics-solar-noon-clock'),
  latex: 't = 720 - 4\\lambda - E + 60\\,z',
  plain: 't = 720 − 4·λ − E + 60·z',
  argSymbols: ['λ', 'E', 'z'],
  resultSymbol: 't',
  variables: {
    'λ': { name: msg('formula-mechanics-solar-noon-clock-lambda-name'), unit: '°' },
    'E': { name: msg('formula-mechanics-solar-noon-clock-e-name'), unit: 'min' },
    'z': { name: msg('formula-mechanics-solar-noon-clock-z-name'), unit: 'h' },
    't': { name: msg('formula-mechanics-solar-noon-clock-t-name'), unit: 'min' },
  },
  curriculum: UA_SUN_TIME,
  explanation: {
    novice: msg('formula-mechanics-solar-noon-clock-explanation-novice'),
    school: msg('formula-mechanics-solar-noon-clock-explanation-school'),
  },
  compute: solarNoonClock,
  examples: [{ args: [30.5233, -7, 2], expected: 724.9068, note: 'Kyiv, winter time, about 20 March' }],
  textSource: 'spark',
  reviewed: false,
});
