import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'uniform-acceleration',
  kind: 'definition',
  name: msg('law-uniform-acceleration'),
  statement: {
    novice: msg('law-uniform-acceleration-statement-novice'),
    school: msg('law-uniform-acceleration-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-uniform-acceleration-story-school') }, citations: [] },
});
