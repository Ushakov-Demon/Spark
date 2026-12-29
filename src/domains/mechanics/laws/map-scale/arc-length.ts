import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** Length of an arc of a circle: l = R·θ (the angle in radians) — how far over the Earth a shot lands. */
export const arcLength = (radius: number, angle: number): number => radius * angle;

export default defineFormula({
  id: 'mechanics.arc-length',
  law: 'map-scale',
  title: msg('formula-mechanics-arc-length'),
  latex: 'l = R \\theta',
  plain: 'l = R · θ',
  argSymbols: ['R', 'θ'],
  resultSymbol: 'l',
  variables: {
    'R': { name: msg('formula-mechanics-arc-length-r-name'), unit: 'm' },
    'θ': { name: msg('formula-mechanics-arc-length-theta-name'), unit: 'rad' },
    'l': { name: msg('formula-mechanics-arc-length-l-name'), unit: 'm' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-arc-length-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-arc-length-explanation-novice'),
    school: msg('formula-mechanics-arc-length-explanation-school'),
  },
  compute: arcLength,
  examples: [{ args: [6371000, 0.1], expected: 637100, note: 'a tenth of a radian over the Earth, m' }],
  textSource: 'spark',
  reviewed: false,
});
