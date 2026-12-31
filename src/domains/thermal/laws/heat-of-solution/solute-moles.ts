import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** The amount of a substance in moles: n = m / M — its mass over its molar mass. */
export const soluteMoles = (mass: number, molarMass: number): number => mass / molarMass;

export default defineFormula({
  id: 'thermal.solute-moles',
  law: 'heat-of-solution',
  title: msg('formula-thermal-solute-moles'),
  latex: 'n = \\dfrac{m}{M}',
  plain: 'n = m / M',
  argSymbols: ['m', 'M'],
  resultSymbol: 'n',
  variables: {
    m: { name: msg('formula-thermal-heat-for-temperature-change-m-name'), unit: 'kg' },
    M: { name: msg('formula-thermal-solute-moles-molar-name'), unit: 'kg/mol' },
    n: { name: msg('formula-thermal-heat-of-solution-n-name'), unit: 'mol' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-thermal-solute-moles-beyond'),
  explanation: {
    novice: msg('formula-thermal-solute-moles-explanation-novice'),
    school: msg('formula-thermal-solute-moles-explanation-school'),
  },
  compute: soluteMoles,
  examples: [{ args: [0.005, 0.05844], expected: 0.08555783709787818, note: '5 g of table salt, mol' }],
  textSource: 'spark',
  reviewed: false,
});
