import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_COMMUNICATING } from '../../curriculum.js';

/** Two liquids balanced in communicating vessels (heights above their boundary): ρ₁·h₁ = ρ₂·h₂, so ρ₂ = ρ₁·h₁ / h₂. */
export const balancedDensity = (rho1: number, h1: number, h2: number): number => (rho1 * h1) / h2;

export default defineFormula({
  id: 'mechanics.communicating-vessels',
  law: 'pressure',
  title: msg('formula-mechanics-communicating-vessels'),
  latex: '\\rho_1 h_1 = \\rho_2 h_2',
  plain: 'ρ₂ = ρ₁·h₁ / h₂',
  argSymbols: ['ρ₁', 'h₁', 'h₂'],
  resultSymbol: 'ρ₂',
  variables: {
    'ρ₂': { name: msg('formula-mechanics-communicating-vessels-variables-name'), unit: 'kg/m³' },
    'ρ₁': { name: msg('formula-mechanics-communicating-vessels-variables-name-2'), unit: 'kg/m³' },
    'h₁': { name: msg('formula-mechanics-communicating-vessels-h-name'), unit: 'm' },
    'h₂': { name: msg('formula-mechanics-communicating-vessels-h-name-2'), unit: 'm' },
  },
  curriculum: UA_COMMUNICATING,
  explanation: {
    novice: msg('formula-mechanics-communicating-vessels-explanation-novice'),
    school: msg('formula-mechanics-communicating-vessels-explanation-school'),
  },
  compute: balancedDensity,
  examples: [{ args: [997.05, 0.046, 0.05], expected: 917.286, note: 'water 4.6 cm against 5 cm of oil' }],
  textSource: 'spark',
  reviewed: false,
});
