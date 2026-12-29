import { celsius, thermalConductance, watts } from '../../../../core/units.js';
import type { Kelvin, ThermalConductance, Watts } from '../../../../core/units.js';
import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** P = G·(Ta − Tb): heat flow from a to b, W. Positive when a is hotter. */
export const heatFlow = (g: ThermalConductance, ta: Kelvin, tb: Kelvin): Watts => watts(g * (ta - tb));

export default defineFormula({
  id: 'thermal.heat-flow',
  law: 'linear-heat-transfer',
  title: msg('formula-thermal-heat-flow'),
  latex: 'P = G \\cdot (T_1 - T_2)',
  plain: 'P = G · (t₁ − t₂)',
  argSymbols: ['G', 't₁', 't₂'],
  resultSymbol: 'P',
  variables: {
    P: {
      name: msg('formula-thermal-heat-flow-p-name'),
      unit: 'W',
      meaning: { school: msg('formula-thermal-heat-flow-meaning-school') },
    },
    G: { name: msg('formula-thermal-heat-flow-g-name'), unit: 'W/K' },
    't₁': { name: msg('formula-thermal-heat-flow-t-name'), unit: 'K' },
    't₂': { name: msg('formula-thermal-heat-flow-t-name-2'), unit: 'K' },
  },
  curriculum: [
    { program: 'ua-nus-2023-holovko', grade: 8, depth: 'qualitative', quote: 'Види передавання тепла: теплопровідність, конвекція, теплове випромінювання.' },
  ],
  beyondCurriculum: msg('formula-thermal-heat-flow-thermal-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-thermal-heat-flow-explanation-novice'),
    school: msg('formula-thermal-heat-flow-explanation-school'),
  },
  compute: heatFlow,
  examples: [{ args: [thermalConductance(5), celsius(80), celsius(20)], expected: 300, note: 'Різниця 60 °C крізь 5 Вт/К' }],
  textSource: 'spark',
  reviewed: false,
});
