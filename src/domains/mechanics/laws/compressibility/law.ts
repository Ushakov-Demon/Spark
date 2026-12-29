import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'compressibility',
  kind: 'definition',
  name: msg('law-compressibility'),
  statement: {
    novice: msg('law-compressibility-statement-novice'),
    school: msg('law-compressibility-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-compressibility-story-school') }, citations: [] },
});
