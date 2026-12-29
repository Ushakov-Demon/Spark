import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_RESISTANCE } from '../../curriculum.js';

/**
 * Pure formulas of current through a liquid (8th grade: Ohm, Joule–Lenz,
 * resistance; electrolysis — Faraday). Plain numbers in SI units.
 */

/** Resistance of the liquid between the electrodes: R = K / κ (K = L / A — the cell constant). */
export const cellResistance = (cellConstant: number, conductivity: number): number => cellConstant / conductivity;

export default defineFormula({
  id: 'electrical.cell-resistance',
  law: 'resistance',
  title: msg('formula-electrical-cell-resistance'),
  latex: 'R = \\frac{K}{\\kappa}, \\quad K = \\frac{L}{S}',
  plain: 'R = K / κ, K = L / S',
  argSymbols: ['K', 'κ'],
  resultSymbol: 'R',
  variables: {
    R: { name: msg('formula-electrical-cell-resistance-r-name'), unit: 'Ω' },
    K: {
      name: msg('formula-electrical-cell-resistance-k-name'),
      unit: '1/m',
      meaning: { school: msg('formula-electrical-cell-resistance-meaning-school') },
    },
    κ: {
      name: msg('formula-electrical-cell-resistance-variables-name'),
      unit: 'S/m',
      meaning: { school: msg('formula-electrical-cell-resistance-meaning-school-2') },
    },
  },
  curriculum: UA_RESISTANCE,
  explanation: {
    novice: msg('formula-electrical-cell-resistance-explanation-novice'),
    school: msg('formula-electrical-cell-resistance-explanation-school'),
    expert: msg('formula-electrical-cell-resistance-explanation-expert'),
  },
  compute: cellResistance,
  examples: [{ args: [30, 5], expected: 6, note: 'Пластини 2×5 см на відстані 3 см у морській воді (κ ≈ 5 См/м)' }],
  textSource: 'spark',
  reviewed: false,
});
