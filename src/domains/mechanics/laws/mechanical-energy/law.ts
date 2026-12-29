import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'mechanical-energy',
  kind: 'definition',
  name: msg('law-mechanical-energy'),
  statement: {
    novice: msg('law-mechanical-energy-statement-novice'),
    school: msg('law-mechanical-energy-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-uniform-motion-story-school') }, citations: [] },
});
