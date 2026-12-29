import { heatCapacity, kilograms, specificHeat } from '../../../../core/units.js';
import type { HeatCapacity, Kilograms, SpecificHeat } from '../../../../core/units.js';
import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** C = m·c */
export const heatCapacityOf = (m: Kilograms, c: SpecificHeat): HeatCapacity => heatCapacity(m * c);

export default defineFormula({
  id: 'thermal.heat-capacity',
  law: 'specific-heat',
  title: msg('formula-thermal-heat-capacity'),
  latex: 'C = c \\cdot m',
  plain: 'C = c · m',
  argSymbols: ['m', 'c'],
  resultSymbol: 'C',
  variables: {
    C: { name: msg('formula-thermal-heat-capacity-c-name'), unit: 'J/K' },
    c: { name: msg('formula-thermal-heat-for-temperature-change-c-name'), unit: 'J/(kg·K)' },
    m: { name: msg('formula-thermal-heat-for-temperature-change-m-name'), unit: 'kg' },
  },
  curriculum: [{ program: 'ua-nus-2023-holovko', grade: 8, depth: 'quantitative', quote: 'теплоємність, питома теплоємність' }],
  explanation: {
    novice: msg('formula-thermal-heat-capacity-explanation-novice'),
    school: msg('formula-thermal-heat-capacity-explanation-school'),
  },
  compute: heatCapacityOf,
  examples: [{ args: [kilograms(2), specificHeat(4181)], expected: 8362, note: '2 кг води' }],
  textSource: 'spark',
  reviewed: false,
});
