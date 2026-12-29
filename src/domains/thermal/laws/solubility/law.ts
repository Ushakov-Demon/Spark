import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'solubility',
  kind: 'definition',
  name: msg('law-solubility'),
  statement: {
    novice: msg('law-solubility-statement-novice'),
    school: msg('law-solubility-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-mass-fraction-story-school') }, citations: [] },
});
