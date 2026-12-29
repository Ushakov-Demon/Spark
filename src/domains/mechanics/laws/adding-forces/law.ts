import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'adding-forces',
  kind: 'definition',
  name: msg('law-adding-forces'),
  statement: {
    novice: msg('law-adding-forces-statement-novice'),
    school: msg('law-adding-forces-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-density-story-school') }, citations: [] },
});
