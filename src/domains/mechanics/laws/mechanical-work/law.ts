import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'mechanical-work',
  kind: 'definition',
  name: msg('law-mechanical-work'),
  statement: {
    novice: msg('law-mechanical-work-statement-novice'),
    school: msg('law-mechanical-work-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-density-story-school') }, citations: [] },
});
