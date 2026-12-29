import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'inertia',
  kind: 'definition',
  name: msg('law-inertia'),
  statement: {
    novice: msg('law-inertia-statement-novice'),
    school: msg('law-inertia-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-inertia-story-school') }, citations: [] },
});
