import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'density',
  kind: 'definition',
  name: msg('law-density'),
  statement: {
    novice: msg('law-density-statement-novice'),
    school: msg('law-density-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-density-story-school') }, citations: [] },
});
