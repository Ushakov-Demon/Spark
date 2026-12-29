import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/**
 * A ball (a wheel) rolling down a height h without slipping: m·g·h = m·v²/2 · (1 + k), k = I/(m·r²) — part of the energy
 * goes into the spin; so v = √(2·g·h / (1 + k)). A solid ball, k = 2/5.
 */
export const rollingSpeed = (g: number, height: number, inertiaShare = 2 / 5): number => Math.sqrt((2 * g * height) / (1 + inertiaShare));

export default defineFormula({
  id: 'mechanics.rolling-speed',
  law: 'mechanical-energy',
  title: msg('formula-mechanics-rolling-speed'),
  latex: 'v = \\sqrt{\\dfrac{2 g h}{1 + k}}',
  plain: 'v = √(2·g·h / (1 + k))',
  argSymbols: ['g', 'h', 'k'],
  resultSymbol: 'v',
  variables: {
    v: { name: msg('formula-mechanics-rolling-speed-v-name'), unit: 'm/s' },
    g: { name: msg('formula-mechanics-weight-g-name'), unit: 'm/s²' },
    h: { name: msg('formula-mechanics-rolling-speed-h-name'), unit: 'm' },
    k: { name: msg('formula-mechanics-rolling-speed-k-name'), unit: '1' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-rolling-speed-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-rolling-speed-explanation-novice'),
    school: msg('formula-mechanics-rolling-speed-explanation-school'),
  },
  compute: rollingSpeed,
  examples: [{ args: [9.80665, 0.1, 0.4], expected: 1.18363, note: 'a solid ball down 10 cm' }],
  textSource: 'spark',
  reviewed: false,
});
