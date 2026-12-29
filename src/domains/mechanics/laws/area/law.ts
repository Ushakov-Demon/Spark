import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'area',
  kind: 'definition',
  name: msg('law-area'),
  statement: {
    novice: msg('law-area-statement-novice'),
    school: msg('law-area-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-area-story-school') }, citations: [] },
});
