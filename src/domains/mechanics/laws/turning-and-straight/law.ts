import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'turning-and-straight',
  kind: 'definition',
  name: msg('law-turning-and-straight'),
  statement: {
    novice: msg('law-turning-and-straight-statement-novice'),
    school: msg('law-turning-and-straight-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-turning-and-straight-story-school') }, citations: [] },
});
