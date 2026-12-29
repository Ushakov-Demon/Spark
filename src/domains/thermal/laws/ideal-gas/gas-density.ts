import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** The density of a gas (an ideal one): ρ = p·M / (R·T) — the ideal gas law. */
export const idealGasDensity = (pressure: number, molarMass: number, temperatureK: number, gasConstant: number): number => (pressure * molarMass) / (gasConstant * temperatureK);

export default defineFormula({
  id: 'thermal.gas-density',
  law: 'ideal-gas',
  title: msg('formula-thermal-gas-density'),
  latex: '\\rho = \\dfrac{p M}{R T}',
  plain: 'ρ = p·M / (R·T)',
  argSymbols: ['p', 'M', 'T', 'R'],
  resultSymbol: 'ρ',
  variables: {
    'ρ': { name: msg('formula-thermal-gas-density-variables-name'), unit: 'kg/m³' },
    p: { name: msg('formula-thermal-gas-density-p-name'), unit: 'Pa' },
    M: { name: msg('formula-thermal-gas-density-m-name'), unit: 'kg/mol' },
    T: { name: msg('formula-thermal-gas-density-t-name'), unit: 'K' },
    R: { name: msg('formula-thermal-gas-density-r-name'), unit: 'J/(mol·K)' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-thermal-gas-density-thermal-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-thermal-gas-density-explanation-novice'),
    school: msg('formula-thermal-gas-density-explanation-school'),
  },
  compute: idealGasDensity,
  examples: [{ args: [101325, 0.0289644, 293.15, 8.31446261815324], expected: 1.2040847758, note: 'dry air at 20 °C' }],
  textSource: 'spark',
  reviewed: false,
});
