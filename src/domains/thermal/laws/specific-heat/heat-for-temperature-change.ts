import { joules, kilograms, specificHeat } from '../../../../core/units.js';
import type { Joules, Kilograms, SpecificHeat } from '../../../../core/units.js';
import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_HEAT_QUANTITY } from '../../curriculum.js';

/** Q = m·c·ΔT — heat needed to change temperature by ΔT. */
export const heatForTemperatureChange = (m: Kilograms, c: SpecificHeat, dT: number): Joules =>
  joules(m * c * dT);

export default defineFormula({
  id: 'thermal.heat-for-temperature-change',
  law: 'specific-heat',
  title: msg('formula-thermal-heat-for-temperature-change'),
  latex: 'Q = c \\cdot m \\cdot \\Delta T',
  plain: 'Q = c · m · ΔT',
  argSymbols: ['m', 'c', 'ΔT'],
  resultSymbol: 'Q',
  variables: {
    Q: {
      name: msg('formula-thermal-heat-for-temperature-change-q-name'),
      unit: 'J',
      meaning: { school: msg('formula-thermal-heat-for-temperature-change-meaning-school') },
    },
    c: {
      name: msg('formula-thermal-heat-for-temperature-change-c-name'),
      unit: 'J/(kg·K)',
      meaning: { school: msg('formula-thermal-heat-for-temperature-change-meaning-school-2') },
    },
    m: { name: msg('formula-thermal-heat-for-temperature-change-m-name'), unit: 'kg' },
    ΔT: {
      name: msg('formula-thermal-heat-for-temperature-change-t-name'),
      unit: 'ΔK',
      meaning: { school: msg('formula-thermal-heat-for-temperature-change-meaning-school-3') },
    },
  },
  curriculum: UA_HEAT_QUANTITY,
  explanation: {
    novice: msg('formula-thermal-heat-for-temperature-change-explanation-novice'),
    school: msg('formula-thermal-heat-for-temperature-change-explanation-school'),
    expert: msg('formula-thermal-heat-for-temperature-change-explanation-expert'),
  },
  compute: heatForTemperatureChange,
  examples: [{ args: [kilograms(0.5), specificHeat(897), 60], expected: 26_910, note: 'Нагріти алюмінієву каструлю 0,5 кг на 60 °C' }],
  textSource: 'spark',
  reviewed: false,
});
