import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'efficiency',
  kind: 'definition',
  name: msg('law-efficiency'),
  statement: {
    novice: msg('law-efficiency-statement-novice'),
    school: msg('law-efficiency-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-density-story-school') }, citations: [] },
});
