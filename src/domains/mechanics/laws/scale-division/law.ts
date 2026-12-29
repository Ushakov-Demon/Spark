import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'scale-division',
  kind: 'definition',
  name: msg('law-scale-division'),
  statement: {
    novice: msg('law-scale-division-statement-novice'),
    school: msg('law-scale-division-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-scale-division-story-school') }, citations: [] },
});
