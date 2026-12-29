import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_FLOATING } from '../../curriculum.js';

/** A body floats when it is less dense than the liquid; then this share of it is under the surface: ρ_body / ρ_liquid. Otherwise it sinks (1). */
export const submergedShare = (bodyDensity: number, liquidDensity: number): number => Math.min(1, bodyDensity / liquidDensity);

export default defineFormula({
  id: 'mechanics.submerged-share',
  law: 'archimedes',
  title: msg('formula-mechanics-submerged-share'),
  latex: '\\dfrac{V_{зан}}{V} = \\dfrac{\\rho_{т}}{\\rho_{р}}',
  plain: 'V_зан / V = ρ_тіла / ρ_рідини (якщо ρ_тіла < ρ_рідини; інакше тіло тоне)',
  argSymbols: ['ρ_т', 'ρ_р'],
  resultSymbol: 'частка',
  variables: {
    частка: { name: msg('formula-mechanics-submerged-share-variables-name'), unit: '' },
    ρ_т: { name: msg('formula-mechanics-submerged-share-variables-name-2'), unit: 'kg/m³' },
    ρ_р: { name: msg('formula-mechanics-buoyant-force-variables-name'), unit: 'kg/m³' },
  },
  curriculum: UA_FLOATING,
  explanation: {
    novice: msg('formula-mechanics-submerged-share-explanation-novice'),
    school: msg('formula-mechanics-submerged-share-explanation-school'),
  },
  compute: submergedShare,
  examples: [{ args: [917, 1000], expected: 0.917, note: 'ice in water' }, { args: [7850, 1000], expected: 1, note: 'steel sinks' }],
  textSource: 'spark',
  reviewed: false,
});
