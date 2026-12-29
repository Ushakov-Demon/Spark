import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'mass-fraction',
  kind: 'definition',
  name: msg('law-mass-fraction'),
  statement: {
    novice: msg('law-mass-fraction-statement-novice'),
    school: msg('law-mass-fraction-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-mass-fraction-story-school') }, citations: [] },
});
