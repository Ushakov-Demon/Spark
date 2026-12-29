import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_COMMUNICATING } from '../../curriculum.js';

/** Two liquids balanced in communicating vessels: the second's height above their boundary, m — ρ₁·h₁ = ρ₂·h₂, so h₂ = ρ₁·h₁ / ρ₂. */
export const balancedHeight = (rho1: number, h1: number, rho2: number): number => (rho1 * h1) / rho2;

export default defineFormula({
  id: 'mechanics.balanced-height',
  law: 'pressure',
  title: msg('formula-mechanics-balanced-height'),
  latex: 'h_2 = \\dfrac{\\rho_1 h_1}{\\rho_2}',
  plain: 'h₂ = ρ₁·h₁ / ρ₂',
  argSymbols: ['ρ₁', 'h₁', 'ρ₂'],
  resultSymbol: 'h₂',
  variables: {
    'ρ₁': { name: msg('formula-mechanics-balanced-height-rho-1-name'), unit: 'kg/m³' },
    'h₁': { name: msg('formula-mechanics-balanced-height-h-1-name'), unit: 'm' },
    'ρ₂': { name: msg('formula-mechanics-balanced-height-rho-2-name'), unit: 'kg/m³' },
    'h₂': { name: msg('formula-mechanics-balanced-height-h-2-name'), unit: 'm' },
  },
  curriculum: UA_COMMUNICATING,
  explanation: {
    novice: msg('formula-mechanics-balanced-height-explanation-novice'),
    school: msg('formula-mechanics-balanced-height-explanation-school'),
  },
  compute: balancedHeight,
  examples: [{ args: [920, 0.05, 997], expected: 0.04613841524573721, note: '5 cm of sunflower oil balanced by water' }],
  textSource: 'spark',
  reviewed: false,
});
