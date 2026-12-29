import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_ROWS } from '../../curriculum.js';

/** An area by a palette (a transparent grid of squares): the whole squares and half the cut ones, S ≈ (N + n/2)·s₀. */
export const paletteArea = (whole: number, cut: number, square: number): number => (whole + cut / 2) * square;

export default defineFormula({
  id: 'mechanics.palette-area',
  law: 'area',
  title: msg('formula-mechanics-palette-area'),
  latex: 'S \\approx \\left(N + \\frac{n}{2}\\right) \\cdot s_0',
  plain: 'S ≈ (N + n/2) · s₀',
  argSymbols: ['N', 'n', 's₀'],
  resultSymbol: 'S',
  variables: {
    S: { name: msg('formula-mechanics-palette-area-s-name'), unit: 'm²' },
    N: { name: msg('formula-mechanics-palette-area-whole-name'), unit: '' },
    n: { name: msg('formula-mechanics-palette-area-cut-name'), unit: '' },
    's₀': { name: msg('formula-mechanics-palette-area-square-name'), unit: 'm²' },
  },
  curriculum: UA_ROWS,
  explanation: {
    novice: msg('formula-mechanics-palette-area-explanation-novice'),
    school: msg('formula-mechanics-palette-area-explanation-school'),
  },
  compute: paletteArea,
  examples: [{ args: [52, 18, 1e-4], expected: 0.0061, note: '52 whole and 18 cut squares of 1 cm²' }],
  textSource: 'spark',
  reviewed: false,
});
