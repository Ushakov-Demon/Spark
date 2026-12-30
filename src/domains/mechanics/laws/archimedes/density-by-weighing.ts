import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_ARCHIMEDES } from '../../curriculum.js';

/**
 * A body's density by hydrostatic weighing: ρ = ρ_liquid·P / (P − P′) — its weight in air against what the liquid
 * takes off it, for a body all under the liquid.
 */
export const densityByWeighing = (weightInAir: number, weightInLiquid: number, liquidDensity: number): number => (liquidDensity * weightInAir) / (weightInAir - weightInLiquid);

export default defineFormula({
  id: 'mechanics.density-by-weighing',
  law: 'archimedes',
  title: msg('formula-mechanics-density-by-weighing'),
  latex: "\\rho_{т} = \\rho_{р} \\cdot \\dfrac{P}{P - P'}",
  plain: 'ρ_т = ρ_р · P / (P − P′)',
  argSymbols: ['P', 'P′', 'ρ_р'],
  resultSymbol: 'ρ_т',
  variables: {
    P: { name: msg('formula-mechanics-buoyant-by-weighing-p-name'), unit: 'N' },
    'P′': { name: msg('formula-mechanics-buoyant-by-weighing-p2-name'), unit: 'N' },
    ρ_р: { name: msg('formula-mechanics-buoyant-force-variables-name'), unit: 'kg/m³' },
    ρ_т: { name: msg('formula-mechanics-submerged-share-variables-name-2'), unit: 'kg/m³' },
  },
  curriculum: UA_ARCHIMEDES,
  explanation: {
    novice: msg('formula-mechanics-density-by-weighing-explanation-novice'),
    school: msg('formula-mechanics-density-by-weighing-explanation-school'),
  },
  compute: densityByWeighing,
  examples: [{ args: [3.9, 2.5, 1000], expected: 2785.714285714286, note: 'a body of 3.9 N showing 2.5 N in water: aluminium, kg/m³' }],
  textSource: 'spark',
  reviewed: false,
});
