import { heatCapacity, seconds, thermalConductance } from '../../../../core/units.js';
import type { HeatCapacity, Seconds, ThermalConductance } from '../../../../core/units.js';
import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** τ = C / G — time constant of exponential cooling. */
export const timeConstant = (c: HeatCapacity, g: ThermalConductance): Seconds => seconds(c / g);

export default defineFormula({
  id: 'thermal.time-constant',
  law: 'newton-cooling',
  title: msg('formula-thermal-time-constant'),
  latex: '\\tau = \\dfrac{C}{G}',
  plain: 'τ = C / G',
  argSymbols: ['C', 'G'],
  resultSymbol: 'τ',
  variables: {
    τ: { name: msg('formula-thermal-time-constant-variables-name'), unit: 's' },
    C: { name: msg('formula-thermal-heat-capacity-c-name'), unit: 'J/K' },
    G: { name: msg('formula-thermal-conduction-conductance-g-name'), unit: 'W/K' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-thermal-time-constant-thermal-formulas-beyond-curriculum'),
  explanation: {
    school: msg('formula-thermal-time-constant-explanation-school'),
  },
  compute: timeConstant,
  examples: [{ args: [heatCapacity(8362), thermalConductance(5)], expected: 1672.4, note: '2 кг води, G = 5 Вт/К → ≈ 28 хвилин' }],
  textSource: 'spark',
  reviewed: false,
});
