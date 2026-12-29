import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'electric-power',
  kind: 'definition',
  name: msg('law-electric-power'),
  statement: {
    novice: msg('law-electric-power-statement-novice'),
    school: msg('law-electric-power-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-electric-power-story-school') }, citations: [] },
});
