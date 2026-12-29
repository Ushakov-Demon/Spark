import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'pressure',
  kind: 'definition',
  name: msg('law-pressure'),
  statement: {
    novice: msg('law-pressure-statement-novice'),
    school: msg('law-pressure-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-density-story-school') }, citations: [] },
});
