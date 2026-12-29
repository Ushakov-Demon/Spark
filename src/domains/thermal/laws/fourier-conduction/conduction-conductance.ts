import { meters, squareMeters, thermalConductance, thermalConductivity } from '../../../../core/units.js';
import type { Meters, SquareMeters, ThermalConductance, ThermalConductivity } from '../../../../core/units.js';
import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_HEAT_TRANSFER } from '../../curriculum.js';

/** Fourier's law for a slab/rod: G = k·A / L */
export const conductionConductance = (k: ThermalConductivity, area: SquareMeters, length: Meters): ThermalConductance => {
  if (!(length > 0)) throw new RangeError('Conduction length must be > 0');
  return thermalConductance((k * area) / length);
};

export default defineFormula({
  id: 'thermal.conduction-conductance',
  law: 'fourier-conduction',
  title: msg('formula-thermal-conduction-conductance'),
  latex: 'G = \\dfrac{k \\cdot A}{L}',
  plain: 'G = k · A / L',
  argSymbols: ['k', 'A', 'L'],
  resultSymbol: 'G',
  variables: {
    G: {
      name: msg('formula-thermal-conduction-conductance-g-name'),
      unit: 'W/K',
      meaning: { school: msg('formula-thermal-conduction-conductance-meaning-school') },
    },
    k: { name: msg('formula-thermal-conduction-conductance-k-name'), unit: 'W/(m·K)' },
    A: { name: msg('formula-thermal-conduction-conductance-a-name'), unit: 'm²' },
    L: { name: msg('formula-thermal-conduction-conductance-l-name'), unit: 'm' },
  },
  curriculum: UA_HEAT_TRANSFER,
  beyondCurriculum: msg('formula-thermal-conduction-conductance-thermal-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-thermal-conduction-conductance-explanation-novice'),
    school: msg('formula-thermal-conduction-conductance-explanation-school'),
  },
  compute: conductionConductance,
  examples: [{ args: [thermalConductivity(401), squareMeters(1e-4), meters(0.1)], expected: 0.401, note: 'Мідний стрижень 1 см² × 10 см' }],
  textSource: 'spark',
  reviewed: false,
});
