import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_TEMPERATURE } from '../../curriculum.js';

/** A metal's resistance warmed by Δt: R = R₀·(1 + α·Δt) — near room temperature its resistivity grows almost linearly. */
export const resistanceAtTemperature = (r0: number, alpha: number, dt: number): number => r0 * (1 + alpha * dt);

export default defineFormula({
  id: 'electrical.resistance-temperature',
  law: 'resistance',
  title: msg('formula-electrical-resistance-temperature'),
  latex: 'R = R_0\\,(1 + \\alpha\\,\\Delta t)',
  plain: 'R = R₀·(1 + α·Δt)',
  argSymbols: ['R₀', 'α', 'Δt'],
  resultSymbol: 'R',
  variables: {
    R: { name: msg('formula-electrical-resistance-temperature-r-name'), unit: 'Ω' },
    'R₀': { name: msg('formula-electrical-resistance-temperature-r-name-2'), unit: 'Ω' },
    α: { name: msg('formula-electrical-resistance-temperature-variables-name'), unit: '1/K', meaning: { school: msg('formula-electrical-resistance-temperature-meaning-school') } },
    Δt: { name: msg('formula-electrical-resistance-temperature-t-name'), unit: '°C' },
  },
  curriculum: UA_TEMPERATURE,
  explanation: {
    novice: msg('formula-electrical-resistance-temperature-explanation-novice'),
    school: msg('formula-electrical-resistance-temperature-explanation-school'),
  },
  compute: resistanceAtTemperature,
  examples: [{ args: [10, 0.00393, 60], expected: 12.358, note: 'a 10 Ω copper coil warmed from 20 to 80 °C' }],
  textSource: 'spark',
  reviewed: false,
});
