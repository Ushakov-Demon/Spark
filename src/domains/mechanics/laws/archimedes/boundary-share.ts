import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_FLOATING } from '../../curriculum.js';

/**
 * A body afloat at the boundary of two liquids (denser than the upper, lighter than the lower): the share of its
 * volume in the lower one. Its weight equals both buoyant forces: ρ·V = ρ_lower·x·V + ρ_upper·(1 − x)·V, so
 * x = (ρ − ρ_upper) / (ρ_lower − ρ_upper).
 */
export const boundaryShare = (body: number, upper: number, lower: number): number => (body - upper) / (lower - upper);

export default defineFormula({
  id: 'mechanics.boundary-share',
  law: 'archimedes',
  title: msg('formula-mechanics-boundary-share'),
  latex: 'x = \\dfrac{\\rho - \\rho_1}{\\rho_2 - \\rho_1}',
  plain: 'x = (ρ − ρ₁) / (ρ₂ − ρ₁)',
  argSymbols: ['ρ', 'ρ₁', 'ρ₂'],
  resultSymbol: 'x',
  variables: {
    'ρ': { name: msg('formula-mechanics-boundary-share-rho-name'), unit: 'kg/m³' },
    'ρ₁': { name: msg('formula-mechanics-boundary-share-rho-upper-name'), unit: 'kg/m³' },
    'ρ₂': { name: msg('formula-mechanics-boundary-share-rho-lower-name'), unit: 'kg/m³' },
    'x': { name: msg('formula-mechanics-boundary-share-x-name'), unit: '1' },
  },
  curriculum: UA_FLOATING,
  beyondCurriculum: msg('formula-mechanics-boundary-share-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-boundary-share-explanation-novice'),
    school: msg('formula-mechanics-boundary-share-explanation-school'),
  },
  compute: boundaryShare,
  examples: [{ args: [1190, 920, 1260], expected: 0.7941176470588235, note: 'acrylic between sunflower oil and glycerol' }],
  textSource: 'spark',
  reviewed: false,
});
