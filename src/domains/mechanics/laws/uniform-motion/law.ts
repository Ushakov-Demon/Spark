import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'uniform-motion',
  kind: 'definition',
  name: msg('law-uniform-motion'),
  statement: {
    novice: msg('law-uniform-motion-statement-novice'),
    school: msg('law-uniform-motion-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-uniform-motion-story-school') }, citations: [] },
});
