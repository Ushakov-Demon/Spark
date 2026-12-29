import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_TEMPERATURE } from '../../curriculum.js';

/** Temperature coefficient of resistance from two measurements: α = (R − R₀) / (R₀·Δt). */
export const temperatureCoefficient = (hot: number, cold: number, warming: number): number => (hot - cold) / (cold * warming);

export default defineFormula({
  id: 'electrical.temperature-coefficient',
  law: 'resistance',
  title: msg('formula-electrical-temperature-coefficient'),
  latex: '\\alpha = \\dfrac{R - R_0}{R_0 \\Delta t}',
  plain: 'α = (R − R₀) / (R₀·Δt)',
  argSymbols: ['R', 'R₀', 'Δt'],
  resultSymbol: 'α',
  variables: {
    'R': { name: msg('formula-electrical-resistance-temperature-r-name'), unit: 'Ω' },
    'R₀': { name: msg('formula-electrical-resistance-temperature-r-name-2'), unit: 'Ω' },
    'Δt': { name: msg('formula-electrical-resistance-temperature-t-name'), unit: '°C' },
    'α': { name: msg('formula-electrical-resistance-temperature-variables-name'), unit: '1/K' },
  },
  curriculum: UA_TEMPERATURE,
  explanation: {
    novice: msg('formula-electrical-temperature-coefficient-explanation-novice'),
    school: msg('formula-electrical-temperature-coefficient-explanation-school'),
  },
  compute: temperatureCoefficient,
  examples: [{ args: [11.95, 10, 50], expected: 0.0038999999999999985, note: '10 Ω to 11.95 Ω over 50 °C, 1/°C' }],
  textSource: 'spark',
  reviewed: false,
});
