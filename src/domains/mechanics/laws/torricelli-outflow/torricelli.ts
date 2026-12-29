import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_FOUNTAIN } from '../../curriculum.js';

/** Torricelli: a liquid flows out from under a height h of itself as fast as a body falling from h, v = √(2·g·h). */
export const outflowSpeed = (g: number, head: number): number => Math.sqrt(2 * g * head);

export default defineFormula({
  id: 'mechanics.torricelli',
  law: 'torricelli-outflow',
  title: msg('formula-mechanics-torricelli'),
  latex: 'v = \\sqrt{2 g H}',
  plain: 'v = √(2·g·H)',
  argSymbols: ['g', 'H'],
  resultSymbol: 'v',
  variables: {
    v: { name: msg('formula-mechanics-torricelli-v-name'), unit: 'm/s' },
    g: { name: msg('formula-mechanics-weight-g-name'), unit: 'm/s²' },
    H: { name: msg('formula-mechanics-torricelli-h-name'), unit: 'm' },
  },
  curriculum: UA_FOUNTAIN,
  beyondCurriculum: msg('formula-mechanics-torricelli-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-torricelli-explanation-novice'),
    school: msg('formula-mechanics-torricelli-explanation-school'),
  },
  compute: outflowSpeed,
  examples: [{ args: [9.80665, 0.5], expected: 3.1315, note: 'half a metre of water above the nozzle' }],
  textSource: 'spark',
  reviewed: false,
});
