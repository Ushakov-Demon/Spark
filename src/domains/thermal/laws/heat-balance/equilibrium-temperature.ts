import { celsius, kelvin, kilograms, specificHeat } from '../../../../core/units.js';
import type { Kelvin, Kilograms, SpecificHeat } from '../../../../core/units.js';
import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** Heat balance equation: final temperature of bodies brought into contact (no losses). */
export function equilibriumTemperature(
  bodies: readonly { readonly mass: Kilograms; readonly specificHeat: SpecificHeat; readonly temperature: Kelvin }[],
): Kelvin {
  let sumC = 0;
  let sumCT = 0;
  for (const b of bodies) {
    const c = b.mass * b.specificHeat;
    sumC += c;
    sumCT += c * b.temperature;
  }
  if (sumC <= 0) throw new RangeError('Total heat capacity must be > 0');
  return kelvin(sumCT / sumC);
}

export default defineFormula({
  id: 'thermal.equilibrium-temperature',
  law: 'heat-balance',
  title: msg('formula-thermal-equilibrium-temperature'),
  latex: '\\theta = \\dfrac{\\sum c_i m_i t_i}{\\sum c_i m_i}',
  plain: 'θ = (c₁m₁t₁ + c₂m₂t₂ + …) / (c₁m₁ + c₂m₂ + …)',
  argSymbols: ['bodies'],
  resultSymbol: 'θ',
  variables: {
    θ: { name: msg('formula-thermal-equilibrium-temperature-variables-name'), unit: 'K' },
    bodies: { name: msg('formula-thermal-equilibrium-temperature-bodies-name'), unit: '' },
  },
  curriculum: [
    { program: 'ua-nus-2023-holovko', grade: 8, depth: 'quantitative', quote: 'Тепловий баланс.' },
    { program: 'ua-2017', grade: 8, depth: 'quantitative', quote: 'Рівняння теплового балансу.' },
    { program: 'ua-2017', grade: 8, depth: 'quantitative', quote: 'Вивчення теплового балансу за умов змішування води різної температури.' },
  ],
  explanation: {
    novice: msg('formula-thermal-equilibrium-temperature-explanation-novice'),
    school: msg('formula-thermal-equilibrium-temperature-explanation-school'),
  },
  compute: equilibriumTemperature,
  examples: [
    {
      args: [
        [
          { mass: kilograms(0.5), specificHeat: specificHeat(385), temperature: celsius(100) },
          { mass: kilograms(0.2), specificHeat: specificHeat(4181), temperature: celsius(20) },
        ],
      ],
      expected: 308.1203509283562,
      note: 'Мідний циліндр 0,5 кг за 100 °C у 0,2 кг води за 20 °C → ≈ 35 °C',
    },
  ],
  textSource: 'spark',
  reviewed: false,
});
