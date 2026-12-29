import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'weight',
  kind: 'definition',
  name: msg('law-weight'),
  statement: {
    novice: msg('law-weight-statement-novice'),
    school: msg('law-weight-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-density-story-school') }, citations: [] },
});
