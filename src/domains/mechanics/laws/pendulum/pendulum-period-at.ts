import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { pendulumPeriod } from './pendulum.js';

/**
 * A pendulum's period at an amplitude θ₀ (rad): the small-swing one lengthened by Bernoulli's first correction,
 * T ≈ 2π·√(l/g)·(1 + θ₀²/16).
 */
export const pendulumPeriodAt = (length: number, g: number, amplitude: number): number => pendulumPeriod(length, g) * (1 + amplitude ** 2 / 16);

export default defineFormula({
  id: 'mechanics.pendulum-period-at',
  law: 'pendulum',
  title: msg('formula-mechanics-pendulum-period-at'),
  latex: 'T \\approx 2\\pi \\sqrt{\\dfrac{l}{g}} \\left(1 + \\dfrac{\\theta_0^2}{16}\\right)',
  plain: 'T ≈ 2π·√(l/g)·(1 + θ₀²/16)',
  argSymbols: ['l', 'g', 'θ₀'],
  resultSymbol: 'T',
  variables: {
    'l': { name: msg('formula-mechanics-pendulum-period-at-l-name'), unit: 'm' },
    'g': { name: msg('formula-mechanics-pendulum-period-at-g-name'), unit: 'N/kg' },
    'θ₀': { name: msg('formula-mechanics-pendulum-period-at-theta-name'), unit: 'rad' },
    'T': { name: msg('formula-mechanics-pendulum-period-at-t-name'), unit: 's' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-pendulum-period-at-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-pendulum-period-at-explanation-novice'),
    school: msg('formula-mechanics-pendulum-period-at-explanation-school'),
  },
  compute: pendulumPeriodAt,
  examples: [{ args: [1, 9.80665, 0.2], expected: 2.0114253158205133, note: 'a metre-long pendulum swung by 0.2 rad (11.5°)' }],
  textSource: 'spark',
  reviewed: false,
});
