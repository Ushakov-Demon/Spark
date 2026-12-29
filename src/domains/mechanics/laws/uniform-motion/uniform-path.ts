import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_UNIFORM } from '../../curriculum.js';

/** The path gone at a steady speed in a time, m: s = v·t. */
export const uniformPath = (speed: number, time: number): number => speed * time;

export default defineFormula({
  id: 'mechanics.uniform-path',
  law: 'uniform-motion',
  title: msg('formula-mechanics-uniform-path'),
  latex: 's = v t',
  plain: 's = v · t',
  argSymbols: ['v', 't'],
  resultSymbol: 's',
  variables: {
    'v': { name: msg('formula-mechanics-uniform-path-v-name'), unit: 'm/s' },
    't': { name: msg('formula-mechanics-uniform-path-t-name'), unit: 's' },
    's': { name: msg('formula-mechanics-uniform-path-s-name'), unit: 'm' },
  },
  curriculum: UA_UNIFORM,
  explanation: {
    novice: msg('formula-mechanics-uniform-path-explanation-novice'),
    school: msg('formula-mechanics-uniform-path-explanation-school'),
  },
  compute: uniformPath,
  examples: [{ args: [0.005, 22.5], expected: 0.1125, note: '5 mm/s for 22.5 s' }],
  textSource: 'spark',
  reviewed: false,
});
