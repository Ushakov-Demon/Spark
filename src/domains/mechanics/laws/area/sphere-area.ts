import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** Area of a sphere of radius r: S = 4π·r² — what a lamp’s light spreads over at the distance r. */
export const sphereArea = (radius: number): number => 4 * Math.PI * radius ** 2;

export default defineFormula({
  id: 'mechanics.sphere-area',
  law: 'area',
  title: msg('formula-mechanics-sphere-area'),
  latex: 'S = 4\\pi r^2',
  plain: 'S = 4π·r²',
  argSymbols: ['r'],
  resultSymbol: 'S',
  variables: {
    'r': { name: msg('formula-mechanics-sphere-area-r-name'), unit: 'm' },
    'S': { name: msg('formula-mechanics-sphere-area-s-name'), unit: 'm²' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-sphere-area-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-sphere-area-explanation-novice'),
    school: msg('formula-mechanics-sphere-area-explanation-school'),
  },
  compute: sphereArea,
  examples: [{ args: [1], expected: 12.566370614359172, note: 'a sphere 1 m round a lamp, m²' }],
  textSource: 'spark',
  reviewed: false,
});
