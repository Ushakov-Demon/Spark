import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';

/** NOAA's fractional year, rad: γ = 2π/365·(N − 1 + (h − 12)/24), N — the day of the year, h — the UTC hour. */
export const dayAngle = (day: number, utcHour: number): number => ((2 * Math.PI) / 365) * (day - 1 + (utcHour - 12) / 24);

export default defineFormula({
  id: 'mechanics.day-angle',
  law: 'sun-and-time',
  title: msg('formula-mechanics-day-angle'),
  latex: '\\gamma = \\dfrac{2\\pi}{365}\\left(N - 1 + \\dfrac{h - 12}{24}\\right)',
  plain: 'γ = 2π/365·(N − 1 + (h − 12)/24)',
  argSymbols: ['N', 'h'],
  resultSymbol: 'γ',
  variables: {
    'N': { name: msg('formula-mechanics-day-angle-n-name'), unit: '' },
    'h': { name: msg('formula-mechanics-day-angle-h-name'), unit: 'h' },
    'γ': { name: msg('formula-mechanics-day-angle-gamma-name'), unit: 'rad' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-day-angle-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-day-angle-explanation-novice'),
    school: msg('formula-mechanics-day-angle-explanation-school'),
  },
  compute: dayAngle,
  examples: [{ args: [79, 10], expected: 1.341273575847697, note: '20 March, 10:00 UTC' }],
  textSource: 'spark',
  reviewed: false,
});
