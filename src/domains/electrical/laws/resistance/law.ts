import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'resistance',
  kind: 'definition',
  name: msg('law-resistance'),
  statement: {
    novice: msg('law-resistance-statement-novice'),
    school: msg('law-resistance-statement-school'),
  },
  history: {
    people: [],
    role: 'associated',
    when: '—',
    story: { school: msg('law-resistance-story-school') },
    citations: [],
  },
});
