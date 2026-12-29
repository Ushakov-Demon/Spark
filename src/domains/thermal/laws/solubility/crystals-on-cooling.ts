import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_CHEM } from '../../curriculum.js';

/** What comes out as crystals on cooling: the difference of the solubilities (g per 100 g of water) times the water, m = (S₁ − S₂)·m_w / 100. */
export const crystalsOnCooling = (solubilityHot: number, solubilityCold: number, water: number): number => ((solubilityHot - solubilityCold) * water) / 100;

export default defineFormula({
  id: 'thermal.crystals-on-cooling',
  law: 'solubility',
  title: msg('formula-thermal-crystals-on-cooling'),
  latex: 'm = \\dfrac{(S_1 - S_2) \\cdot m_{в}}{100}',
  plain: 'm = (S₁ − S₂) · m_в / 100',
  argSymbols: ['S₁', 'S₂', 'm_в'],
  resultSymbol: 'm',
  variables: {
    m: { name: msg('formula-thermal-crystals-on-cooling-m-name'), unit: 'g' },
    'S₁': { name: msg('formula-thermal-crystals-on-cooling-s-name'), unit: 'g/100 g' },
    'S₂': { name: msg('formula-thermal-crystals-on-cooling-s-name-2'), unit: 'g/100 g' },
    m_в: { name: msg('formula-thermal-crystals-on-cooling-m-name-2'), unit: 'g' },
  },
  curriculum: UA_CHEM('Залежність розчинності твердих і газуватих речовин від температури.'),
  explanation: {
    novice: msg('formula-thermal-crystals-on-cooling-explanation-novice'),
    school: msg('formula-thermal-crystals-on-cooling-explanation-school'),
  },
  compute: crystalsOnCooling,
  examples: [{ args: [40, 32, 100], expected: 8, note: 'from 40 to 32 g per 100 g, 100 g of water' }],
  textSource: 'spark',
  reviewed: false,
});
