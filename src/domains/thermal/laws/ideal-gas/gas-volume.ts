import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** The volume of a gas from its amount: V = n·R·T / p (the ideal gas law). */
export const gasVolume = (moles: number, gasConstant: number, temperatureK: number, pressure: number): number => (moles * gasConstant * temperatureK) / pressure;

export default defineFormula({
  id: 'thermal.gas-volume',
  law: 'ideal-gas',
  title: msg('formula-thermal-gas-volume'),
  latex: 'V = \\dfrac{n R T}{p}',
  plain: 'V = n·R·T / p',
  argSymbols: ['n', 'R', 'T', 'p'],
  resultSymbol: 'V',
  variables: {
    n: { name: msg('formula-thermal-heat-of-solution-n-name'), unit: 'mol' },
    R: { name: msg('formula-thermal-gas-volume-r-name'), unit: 'J/(mol·K)' },
    T: { name: msg('formula-thermal-gas-volume-t-name'), unit: 'K' },
    p: { name: msg('formula-thermal-gas-volume-p-name'), unit: 'Pa' },
    V: { name: msg('formula-thermal-gas-volume-v-name'), unit: 'm³' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-thermal-gas-volume-beyond'),
  explanation: {
    novice: msg('formula-thermal-gas-volume-explanation-novice'),
    school: msg('formula-thermal-gas-volume-explanation-school'),
  },
  compute: gasVolume,
  examples: [{ args: [0.001, 8.314462618, 293.15, 101325], expected: 0.000024055116866189983, note: 'a thousandth of a mole of gas at 20 °C and normal pressure, m³' }],
  textSource: 'spark',
  reviewed: false,
});
