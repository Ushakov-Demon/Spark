import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'heat-of-solution',
  kind: 'definition',
  name: msg('law-heat-of-solution'),
  statement: {
    novice: msg('law-heat-of-solution-statement-novice'),
    school: msg('law-heat-of-solution-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-mass-fraction-story-school') }, citations: [] },
});
