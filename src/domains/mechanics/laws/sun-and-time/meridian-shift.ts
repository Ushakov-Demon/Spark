import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_SUN_TIME } from '../../curriculum.js';

/** How much later than the zone's clock noon the Sun stands highest for the town's longitude alone, minutes: 4·(15·z − λ) — 4 minutes a degree west of the zone's meridian 15·z. */
export const meridianShift = (longitude: number, zone: number): number => 4 * (15 * zone - longitude);

export default defineFormula({
  id: 'mechanics.meridian-shift',
  law: 'sun-and-time',
  title: msg('formula-mechanics-meridian-shift'),
  latex: '\\Delta t = 4\\,(15 z - \\lambda)',
  plain: 'Δt = 4·(15·z − λ)',
  argSymbols: ['λ', 'z'],
  resultSymbol: 'Δt',
  variables: {
    'λ': { name: msg('formula-mechanics-meridian-shift-lambda-name'), unit: '°' },
    'z': { name: msg('formula-mechanics-meridian-shift-z-name'), unit: 'h' },
    'Δt': { name: msg('formula-mechanics-meridian-shift-dt-name'), unit: 'min' },
  },
  curriculum: UA_SUN_TIME,
  explanation: {
    novice: msg('formula-mechanics-meridian-shift-explanation-novice'),
    school: msg('formula-mechanics-meridian-shift-explanation-school'),
  },
  compute: meridianShift,
  examples: [{ args: [30.5233, 2], expected: -2.093199999999996, note: 'Kyiv in the zone UTC+2' }],
  textSource: 'spark',
  reviewed: false,
});
