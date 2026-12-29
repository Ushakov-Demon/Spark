import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'period',
  kind: 'definition',
  name: msg('law-period'),
  statement: {
    novice: msg('law-period-statement-novice'),
    school: msg('law-period-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-uniform-motion-story-school') }, citations: [] },
});
