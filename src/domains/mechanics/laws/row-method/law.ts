import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'row-method',
  kind: 'definition',
  name: msg('law-row-method'),
  statement: {
    novice: msg('law-row-method-statement-novice'),
    school: msg('law-row-method-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-row-method-story-school') }, citations: [] },
});
