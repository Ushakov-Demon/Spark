import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_RELATIVE } from '../../curriculum.js';

/**
 * A body moving straight across a medium that itself moves sideways (a bubble rising in a carried glass): its path as
 * seen from the table, m — the two motions at right angles add as the sides of a right triangle, l = √(h² + s²).
 */
export const crossedPath = (across: number, along: number): number => Math.hypot(across, along);

export default defineFormula({
  id: 'mechanics.crossed-path',
  law: 'uniform-motion',
  title: msg('formula-mechanics-crossed-path'),
  latex: 'l = \\sqrt{h^2 + s^2}',
  plain: 'l = √(h² + s²)',
  argSymbols: ['h', 's'],
  resultSymbol: 'l',
  variables: {
    'h': { name: msg('formula-mechanics-crossed-path-h-name'), unit: 'm' },
    's': { name: msg('formula-mechanics-crossed-path-s-name'), unit: 'm' },
    'l': { name: msg('formula-mechanics-crossed-path-l-name'), unit: 'm' },
  },
  curriculum: UA_RELATIVE,
  explanation: {
    novice: msg('formula-mechanics-crossed-path-explanation-novice'),
    school: msg('formula-mechanics-crossed-path-explanation-school'),
  },
  compute: crossedPath,
  examples: [{ args: [0.09, 0.12], expected: 0.15, note: '9 cm up, the glass carried 12 cm' }],
  textSource: 'spark',
  reviewed: false,
});
