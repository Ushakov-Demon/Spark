import { squareMeters } from '../../../../core/units.js';
import type { SquareMeters } from '../../../../core/units.js';
import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** ṁ = h_m · A · (ρ_s − ρ_∞) — evaporation rate from a liquid surface, kg/s. */
export const evaporationRate = (hm: number, area: SquareMeters, rhoSurface: number, rhoAir: number): number => hm * area * (rhoSurface - rhoAir);

export default defineFormula({
  id: 'thermal.evaporation-rate',
  law: 'evaporation',
  title: msg('formula-thermal-evaporation-rate'),
  latex: '\\dot m = h_m \\cdot A \\cdot (\\rho_s - \\rho_\\infty)',
  plain: 'ṁ = h_m · A · (ρ_s − ρ_∞)',
  argSymbols: ['h_m', 'A', 'ρ_s', 'ρ_∞'],
  resultSymbol: 'ṁ',
  variables: {
    'ṁ': { name: msg('formula-thermal-evaporation-rate-variables-name'), unit: 'kg/s' },
    'h_m': { name: msg('formula-thermal-evaporation-rate-h-m-name'), unit: 'm/s' },
    A: { name: msg('formula-thermal-evaporation-rate-a-name'), unit: 'm²' },
    'ρ_s': { name: msg('formula-thermal-evaporation-rate-s-name'), unit: 'kg/m³' },
    'ρ_∞': { name: msg('formula-thermal-evaporation-rate-variables-name-2'), unit: 'kg/m³' },
  },
  curriculum: [{ program: 'ua-2017', grade: 8, depth: 'qualitative', quote: 'Пароутворення і конденсація.' }],
  beyondCurriculum: msg('formula-thermal-evaporation-rate-thermal-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-thermal-evaporation-rate-explanation-novice'),
    school: msg('formula-thermal-evaporation-rate-explanation-school'),
  },
  compute: evaporationRate,
  examples: [{ args: [0.01, squareMeters(0.05), 0.42, 0.01], expected: 0.000205, note: 'Каструля з водою ≈ 90 °C у кімнаті' }],
  textSource: 'spark',
  reviewed: false,
});
