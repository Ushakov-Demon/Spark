import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';

/**
 * The Sun's hour angle, degrees (0 — true noon, 15° an hour): the true solar time from the clock, t = clock + E + 4·λ − 60·zone
 * (minutes; λ — the longitude, east positive), then H = t/4 − 180.
 */
export const hourAngle = (clock: number, equation: number, longitude: number, zone: number): number => (clock + equation + 4 * longitude - 60 * zone) / 4 - 180;

export default defineFormula({
  id: 'mechanics.hour-angle',
  law: 'sun-and-time',
  title: msg('formula-mechanics-hour-angle'),
  latex: 'H = \\dfrac{t + E + 4\\lambda - 60\\,z}{4} - 180',
  plain: 'H = (t + E + 4·λ − 60·z) / 4 − 180',
  argSymbols: ['t', 'E', 'λ', 'z'],
  resultSymbol: 'H',
  variables: {
    't': { name: msg('formula-mechanics-hour-angle-t-name'), unit: 'min' },
    'E': { name: msg('formula-mechanics-hour-angle-e-name'), unit: 'min' },
    'λ': { name: msg('formula-mechanics-hour-angle-lambda-name'), unit: '°' },
    'z': { name: msg('formula-mechanics-hour-angle-z-name'), unit: 'h' },
    'H': { name: msg('formula-mechanics-hour-angle-h-name'), unit: '°' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-hour-angle-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-hour-angle-explanation-novice'),
    school: msg('formula-mechanics-hour-angle-explanation-school'),
  },
  compute: hourAngle,
  examples: [{ args: [720, -7, 30.5233, 2], expected: -1.226699999999994, note: 'Kyiv, 12:00 by the clock in winter time, 20 March' }],
  textSource: 'spark',
  reviewed: false,
});
