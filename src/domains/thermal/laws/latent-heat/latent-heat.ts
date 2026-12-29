import { joules, kilograms } from '../../../../core/units.js';
import type { Joules, Kilograms } from '../../../../core/units.js';
import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** Q = λ·m — heat to melt (or released when freezing) / to vaporise a mass m. */
export const latentHeat = (m: Kilograms, lambda: number): Joules => joules(m * lambda);

export default defineFormula({
  id: 'thermal.latent-heat',
  law: 'latent-heat',
  title: msg('formula-thermal-latent-heat'),
  latex: 'Q = \\lambda \\cdot m',
  plain: 'Q = λ · m',
  argSymbols: ['m', 'λ'],
  resultSymbol: 'Q',
  variables: {
    Q: { name: msg('formula-thermal-heat-for-temperature-change-q-name'), unit: 'J' },
    m: { name: msg('formula-thermal-latent-heat-m-name'), unit: 'kg' },
    λ: {
      name: msg('formula-thermal-latent-heat-variables-name'),
      unit: 'J/kg',
      meaning: { school: msg('formula-thermal-latent-heat-meaning-school') },
    },
  },
  curriculum: [
    { program: 'ua-nus-2023-holovko', grade: 8, depth: 'quantitative', quote: 'Розрахунок кількості теплоти при пароутворенні /конденсації.' },
    { program: 'ua-nus-2023-holovko', grade: 8, depth: 'quantitative', quote: 'Плавлення. Тверднення Розрахунок кількості теплоти при плавленні/твердненні тіл.' },
    { program: 'ua-2017', grade: 8, depth: 'quantitative', quote: 'Розрахунок кількості теплоти при плавленні/твердненні тіл.' },
    { program: 'ua-2017', grade: 8, depth: 'quantitative', quote: 'Розрахунок кількості теплоти при пароутворенні/конденсації.' },
  ],
  explanation: {
    novice: msg('formula-thermal-latent-heat-explanation-novice'),
    school: msg('formula-thermal-latent-heat-explanation-school'),
  },
  compute: latentHeat,
  examples: [{ args: [kilograms(0.5), 334_000], expected: 167_000, note: 'Розплавити 0,5 кг льоду' }],
  textSource: 'spark',
  reviewed: false,
});
