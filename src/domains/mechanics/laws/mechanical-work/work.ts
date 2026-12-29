import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_WORK } from '../../curriculum.js';

/** Mechanical work of a force along the way the body goes: A = F·s. */
export const work = (force: number, distance: number): number => force * distance;

export default defineFormula({
  id: 'mechanics.work',
  law: 'mechanical-work',
  title: msg('formula-mechanics-work'),
  latex: 'A = F \\cdot s',
  plain: 'A = F · s',
  argSymbols: ['F', 's'],
  resultSymbol: 'A',
  variables: {
    A: { name: msg('formula-mechanics-work-a-name'), unit: 'J' },
    F: { name: msg('formula-mechanics-work-f-name'), unit: 'N' },
    s: { name: msg('formula-mechanics-work-s-name'), unit: 'm' },
  },
  curriculum: UA_WORK,
  explanation: {
    novice: msg('formula-mechanics-work-explanation-novice'),
    school: msg('formula-mechanics-work-explanation-school'),
  },
  compute: work,
  examples: [{ args: [490.3, 2.88], expected: 1412.064, note: '50 kg up one floor, 2.88 m' }],
  textSource: 'spark',
  reviewed: false,
});
