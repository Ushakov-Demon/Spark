import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_CHEM } from '../../curriculum.js';

/** Heat a dissolving takes in or gives off: the amount of substance times its molar heat of solution, Q = n·ΔH. */
export const heatOfSolution = (moles: number, molarHeat: number): number => moles * molarHeat;

export default defineFormula({
  id: 'thermal.heat-of-solution',
  law: 'heat-of-solution',
  title: msg('formula-thermal-heat-of-solution'),
  latex: 'Q = n \\cdot \\Delta H',
  plain: 'Q = n · ΔH',
  argSymbols: ['n', 'ΔH'],
  resultSymbol: 'Q',
  variables: {
    Q: { name: msg('formula-thermal-heat-of-solution-q-name'), unit: 'J' },
    n: { name: msg('formula-thermal-heat-of-solution-n-name'), unit: 'mol', meaning: { school: msg('formula-thermal-heat-of-solution-meaning-school') } },
    ΔH: { name: msg('formula-thermal-heat-of-solution-h-name'), unit: 'J/mol' },
  },
  curriculum: UA_CHEM('Дослідження виділення або поглинання теплоти розчину під час розчинення.'),
  explanation: {
    novice: msg('formula-thermal-heat-of-solution-explanation-novice'),
    school: msg('formula-thermal-heat-of-solution-explanation-school'),
  },
  compute: heatOfSolution,
  examples: [{ args: [0.25, 14780], expected: 3695, note: 'a quarter mole of ammonium chloride' }],
  textSource: 'spark',
  reviewed: false,
});
