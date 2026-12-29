import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_LEVER } from '../../curriculum.js';

/** Moment of a force about an axis: the force times its arm, M = F·l. */
export const moment = (force: number, arm: number): number => force * arm;

export default defineFormula({
  id: 'mechanics.moment',
  law: 'lever',
  title: msg('formula-mechanics-moment'),
  latex: 'M = F \\cdot l',
  plain: 'M = F · l',
  argSymbols: ['F', 'l'],
  resultSymbol: 'M',
  variables: {
    M: { name: msg('formula-mechanics-moment-m-name'), unit: 'N·m' },
    F: { name: msg('formula-mechanics-moment-f-name'), unit: 'N' },
    l: { name: msg('formula-mechanics-moment-l-name'), unit: 'm', meaning: { school: msg('formula-mechanics-moment-meaning-school') } },
  },
  curriculum: UA_LEVER,
  explanation: {
    novice: msg('formula-mechanics-moment-explanation-novice'),
    school: msg('formula-mechanics-moment-explanation-school'),
  },
  compute: moment,
  examples: [{ args: [1.96, 0.1], expected: 0.196, note: 'two 100 g weights 10 cm from the axis' }],
  textSource: 'spark',
  reviewed: false,
});
