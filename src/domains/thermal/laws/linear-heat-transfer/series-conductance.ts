import { thermalConductance } from '../../../../core/units.js';
import type { ThermalConductance } from '../../../../core/units.js';
import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/**
 * Two conductances one after another (wall, then boundary layer of water):
 * 1/G = 1/G₁ + 1/G₂ — thermal resistances add up, like resistors in series.
 */
export const seriesConductance = (g1: ThermalConductance, g2: ThermalConductance): ThermalConductance => {
  if (!(g1 > 0 && g2 > 0)) throw new RangeError('Conductances must be > 0');
  return thermalConductance(1 / (1 / g1 + 1 / g2));
};

export default defineFormula({
  id: 'thermal.series-conductance',
  law: 'linear-heat-transfer',
  title: msg('formula-thermal-series-conductance'),
  latex: '\\dfrac{1}{G} = \\dfrac{1}{G_1} + \\dfrac{1}{G_2}',
  plain: '1/G = 1/G₁ + 1/G₂',
  argSymbols: ['G₁', 'G₂'],
  resultSymbol: 'G',
  variables: {
    G: { name: msg('formula-thermal-series-conductance-g-name'), unit: 'W/K' },
    'G₁': { name: msg('formula-thermal-series-conductance-g-name-2'), unit: 'W/K' },
    'G₂': { name: msg('formula-thermal-series-conductance-g-name-3'), unit: 'W/K' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-thermal-series-conductance-thermal-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-thermal-series-conductance-explanation-novice'),
    school: msg('formula-thermal-series-conductance-explanation-school'),
  },
  compute: seriesConductance,
  examples: [{ args: [thermalConductance(2), thermalConductance(2)], expected: 1, note: 'Два однакові шари по 2 Вт/К → 1 Вт/К' }],
  textSource: 'spark',
  reviewed: false,
});
