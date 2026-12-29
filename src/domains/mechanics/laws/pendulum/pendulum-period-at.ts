import { pendulumPeriod } from './pendulum.js';

/**
 * A pendulum's period at an amplitude θ₀ (rad): the small-swing one lengthened by Bernoulli's first correction,
 * T ≈ 2π·√(l/g)·(1 + θ₀²/16).
 */
export const pendulumPeriodAt = (length: number, g: number, amplitude: number): number => pendulumPeriod(length, g) * (1 + amplitude ** 2 / 16);
