import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_MAPS } from '../../curriculum.js';

/** A map or a plan at a scale of 1 : N: a length on it times N is the length on the ground, L = l·N. */
export const groundDistance = (onMap: number, scaleDenominator: number): number => onMap * scaleDenominator;

export default defineFormula({
  id: 'mechanics.map-scale',
  law: 'map-scale',
  title: msg('formula-mechanics-map-scale'),
  latex: 'L = l \\cdot N',
  plain: 'L = l · N',
  argSymbols: ['l', 'N'],
  resultSymbol: 'L',
  variables: {
    L: { name: msg('formula-mechanics-map-scale-l-name'), unit: 'm' },
    l: { name: msg('formula-mechanics-map-scale-l-name-2'), unit: 'm' },
    N: { name: msg('formula-mechanics-map-scale-n-name'), unit: '1' },
  },
  curriculum: UA_MAPS,
  explanation: {
    novice: msg('formula-mechanics-map-scale-explanation-novice'),
    school: msg('formula-mechanics-map-scale-explanation-school'),
  },
  compute: groundDistance,
  examples: [{ args: [0.234, 2_000_000], expected: 468_000, note: '23.4 cm at 1 : 2,000,000' }],
  textSource: 'spark',
  reviewed: false,
});
