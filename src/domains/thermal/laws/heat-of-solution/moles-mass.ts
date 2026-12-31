import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** A substance's mass from its amount: m = n·M. */
export const molesMass = (moles: number, molarMass: number): number => moles * molarMass;

export default defineFormula({
  id: 'thermal.moles-mass',
  law: 'heat-of-solution',
  title: msg('formula-thermal-moles-mass'),
  latex: 'm = n \\cdot M',
  plain: 'm = n · M',
  argSymbols: ['n', 'M'],
  resultSymbol: 'm',
  variables: {
    n: { name: msg('formula-thermal-heat-of-solution-n-name'), unit: 'mol' },
    M: { name: msg('formula-thermal-solute-moles-molar-name'), unit: 'kg/mol' },
    m: { name: msg('formula-thermal-heat-for-temperature-change-m-name'), unit: 'kg' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-thermal-solute-moles-beyond'),
  explanation: {
    novice: msg('formula-thermal-moles-mass-explanation-novice'),
    school: msg('formula-thermal-moles-mass-explanation-school'),
  },
  compute: molesMass,
  examples: [{ args: [0.001, 0.063546], expected: 0.000063546, note: 'a thousandth of a mole of copper, kg' }],
  textSource: 'spark',
  reviewed: false,
});
