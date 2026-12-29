import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_WINCH } from '../../curriculum.js';

/** A thread wound on (off) a spool: each turn moves it by the circumference, l = π·d·n. */
export const woundLength = (diameter: number, turns: number): number => Math.PI * diameter * turns;

export default defineFormula({
  id: 'mechanics.wound-length',
  law: 'turning-and-straight',
  title: msg('formula-mechanics-wound-length'),
  latex: 'l = \\pi \\cdot d \\cdot n',
  plain: 'l = π · d · n',
  argSymbols: ['d', 'n'],
  resultSymbol: 'l',
  variables: {
    l: { name: msg('formula-mechanics-wound-length-l-name'), unit: 'm' },
    d: { name: msg('formula-mechanics-wound-length-d-name'), unit: 'm' },
    n: { name: msg('formula-mechanics-wound-length-n-name'), unit: '' },
  },
  curriculum: UA_WINCH,
  explanation: {
    novice: msg('formula-mechanics-wound-length-explanation-novice'),
    school: msg('formula-mechanics-wound-length-explanation-school'),
  },
  compute: woundLength,
  examples: [{ args: [0.02, 5], expected: 0.314159, note: '5 turns of a 2 cm reel' }],
  textSource: 'spark',
  reviewed: false,
});
