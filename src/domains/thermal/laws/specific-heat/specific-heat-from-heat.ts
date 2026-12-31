import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_HEAT_QUANTITY } from '../../curriculum.js';

/** A substance's specific heat from the heat it took: c = Q / (m·ΔT), Q = c·m·ΔT read for c. */
export const specificHeatFromHeat = (heat: number, mass: number, dT: number): number => heat / (mass * dT);

export default defineFormula({
  id: 'thermal.specific-heat-from-heat',
  law: 'specific-heat',
  title: msg('formula-thermal-specific-heat-from-heat'),
  latex: 'c = \\dfrac{Q}{m \\cdot \\Delta T}',
  plain: 'c = Q / (m · ΔT)',
  argSymbols: ['Q', 'm', 'ΔT'],
  resultSymbol: 'c',
  variables: {
    Q: { name: msg('formula-thermal-heat-for-temperature-change-q-name'), unit: 'J' },
    m: { name: msg('formula-thermal-heat-for-temperature-change-m-name'), unit: 'kg' },
    ΔT: { name: msg('formula-thermal-heat-for-temperature-change-t-name'), unit: 'K' },
    c: { name: msg('formula-thermal-heat-for-temperature-change-c-name'), unit: 'J/(kg·K)' },
  },
  curriculum: UA_HEAT_QUANTITY,
  explanation: {
    novice: msg('formula-thermal-specific-heat-from-heat-explanation-novice'),
    school: msg('formula-thermal-specific-heat-from-heat-explanation-school'),
  },
  compute: specificHeatFromHeat,
  examples: [{ args: [41800, 1, 10], expected: 4180, note: '41.8 kJ warms 1 kg by 10 °C: water, J/(kg·K)' }],
  textSource: 'spark',
  reviewed: false,
});
