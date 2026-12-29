import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';

/** The area of a circle from its diameter, m²: S = π·d² / 4 — a tube's or a syringe's cross-section. */
export const circleArea = (diameter: number): number => (Math.PI * diameter ** 2) / 4;

export default defineFormula({
  id: 'mechanics.circle-area',
  law: 'area',
  title: msg('formula-mechanics-circle-area'),
  latex: 'S = \\dfrac{\\pi d^2}{4}',
  plain: 'S = π·d² / 4',
  argSymbols: ['d'],
  resultSymbol: 'S',
  variables: {
    'd': { name: msg('formula-mechanics-circle-area-d-name'), unit: 'm' },
    'S': { name: msg('formula-mechanics-circle-area-s-name'), unit: 'm²' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-circle-area-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-circle-area-explanation-novice'),
    school: msg('formula-mechanics-circle-area-explanation-school'),
  },
  compute: circleArea,
  examples: [{ args: [0.01], expected: 0.00007853981633974483, note: 'a tube 1 cm across' }],
  textSource: 'spark',
  reviewed: false,
});
