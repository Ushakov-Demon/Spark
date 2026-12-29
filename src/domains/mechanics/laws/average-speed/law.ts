import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'average-speed',
  kind: 'definition',
  name: msg('law-average-speed'),
  statement: {
    novice: msg('law-average-speed-statement-novice'),
    school: msg('law-average-speed-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-density-story-school') }, citations: [] },
});
