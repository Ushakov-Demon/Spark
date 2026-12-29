import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_EFFICIENCY } from '../../curriculum.js';

/** Efficiency of a machine: the useful work over the work done, η = A_useful / A_done. */
export const efficiency = (useful: number, done: number): number => useful / done;

export default defineFormula({
  id: 'mechanics.efficiency',
  law: 'efficiency',
  title: msg('formula-mechanics-efficiency'),
  latex: '\\eta = \\dfrac{A_{к}}{A_{п}}',
  plain: 'η = A_к / A_п',
  argSymbols: ['A_к', 'A_п'],
  resultSymbol: 'η',
  variables: {
    η: { name: msg('formula-mechanics-efficiency-variables-name'), unit: '' },
    A_к: { name: msg('formula-mechanics-efficiency-a-name'), unit: 'J', meaning: { school: msg('formula-mechanics-efficiency-meaning-school') } },
    A_п: { name: msg('formula-mechanics-efficiency-a-name-2'), unit: 'J', meaning: { school: msg('formula-mechanics-efficiency-meaning-school-2') } },
  },
  curriculum: UA_EFFICIENCY,
  explanation: {
    novice: msg('formula-mechanics-efficiency-explanation-novice'),
    school: msg('formula-mechanics-efficiency-explanation-school'),
  },
  compute: efficiency,
  examples: [{ args: [0.337, 0.84], expected: 0.4011904761904762, note: 'a block with weights up a 0.6 m board raised 10 cm' }],
  textSource: 'spark',
  reviewed: false,
});
