import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_INERTIA } from '../../curriculum.js';

/** How many times one body is heavier than another, from how they push apart: m₂ / m₁ = v₁ / v₂. */
export const massRatio = (speedFirst: number, speedSecond: number): number => speedFirst / speedSecond;

export default defineFormula({
  id: 'mechanics.mass-ratio',
  law: 'inertia',
  title: msg('formula-mechanics-mass-ratio'),
  latex: '\\dfrac{m_2}{m_1} = \\dfrac{v_1}{v_2}',
  plain: 'm₂ / m₁ = v₁ / v₂',
  argSymbols: ['v₁', 'v₂'],
  resultSymbol: 'm₂/m₁',
  variables: {
    'v₁': { name: msg('formula-mechanics-mass-ratio-v1-name'), unit: 'm/s' },
    'v₂': { name: msg('formula-mechanics-mass-ratio-v2-name'), unit: 'm/s' },
    'm₂/m₁': { name: msg('formula-mechanics-mass-ratio-ratio-name'), unit: '' },
  },
  curriculum: UA_INERTIA,
  explanation: {
    novice: msg('formula-mechanics-mass-ratio-explanation-novice'),
    school: msg('formula-mechanics-mass-ratio-explanation-school'),
  },
  compute: massRatio,
  examples: [{ args: [0.3, 0.15], expected: 2, note: 'one cart twice as fast: the other twice as massive' }],
  textSource: 'spark',
  reviewed: false,
});
