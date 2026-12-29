import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'sun-and-time',
  kind: 'definition',
  name: msg('law-sun-and-time'),
  statement: {
    novice: msg('law-sun-and-time-statement-novice'),
    school: msg('law-sun-and-time-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-sun-and-time-story-school') }, citations: [] },
});
