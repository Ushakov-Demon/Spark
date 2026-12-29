import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';

/**
 * A column's (a prism's, a cylinder's) base from its volume and height, or its height from the volume and the base,
 * by V = S·h: S = V / h, h = V / S — a syringe's area from its scale, an oil column's height from the millilitres poured.
 */
export const prismSide = (volume: number, other: number): number => volume / other;

export default defineFormula({
  id: 'mechanics.prism-side',
  law: 'area',
  title: msg('formula-mechanics-prism-side'),
  latex: 'h = \\dfrac{V}{S}',
  plain: 'h = V / S',
  argSymbols: ['V', 'S'],
  resultSymbol: 'h',
  variables: {
    'V': { name: msg('formula-mechanics-prism-side-v-name'), unit: 'm³' },
    'S': { name: msg('formula-mechanics-prism-side-s-name'), unit: 'm²' },
    'h': { name: msg('formula-mechanics-prism-side-h-name'), unit: 'm' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-prism-side-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-prism-side-explanation-novice'),
    school: msg('formula-mechanics-prism-side-explanation-school'),
  },
  compute: prismSide,
  examples: [{ args: [1e-6, 0.057], expected: 0.000017543859649122806, note: '1 mL over a 5.7 cm scale: the piston’s area, m²' }],
  textSource: 'spark',
  reviewed: false,
});
