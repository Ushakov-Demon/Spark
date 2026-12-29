import { heatTransferCoeff, squareMeters, thermalConductance } from '../../../../core/units.js';
import type { HeatTransferCoeff, SquareMeters, ThermalConductance } from '../../../../core/units.js';
import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_HEAT_TRANSFER } from '../../curriculum.js';

/** Newton's law of cooling: G = h·A */
export const convectionConductance = (h: HeatTransferCoeff, area: SquareMeters): ThermalConductance =>
  thermalConductance(h * area);

export default defineFormula({
  id: 'thermal.convection-conductance',
  law: 'newton-cooling',
  title: msg('formula-thermal-convection-conductance'),
  latex: 'G = h \\cdot A',
  plain: 'G = h · A',
  argSymbols: ['h', 'A'],
  resultSymbol: 'G',
  variables: {
    G: {
      name: msg('formula-thermal-conduction-conductance-g-name'),
      unit: 'W/K',
      meaning: { school: msg('formula-thermal-convection-conductance-meaning-school') },
    },
    h: {
      name: msg('formula-thermal-convection-conductance-h-name'),
      unit: 'W/(m²·K)',
      meaning: {
        school: msg('formula-thermal-convection-conductance-meaning-school-2'),
      },
    },
    A: { name: msg('formula-thermal-convection-conductance-a-name'), unit: 'm²' },
  },
  curriculum: UA_HEAT_TRANSFER,
  beyondCurriculum: msg('formula-thermal-convection-conductance-thermal-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-thermal-convection-conductance-explanation-novice'),
    school: msg('formula-thermal-convection-conductance-explanation-school'),
  },
  compute: convectionConductance,
  examples: [{ args: [heatTransferCoeff(10), squareMeters(0.5)], expected: 5, note: 'Поверхня 0,5 м² у нерухомому повітрі' }],
  textSource: 'spark',
  reviewed: false,
});
