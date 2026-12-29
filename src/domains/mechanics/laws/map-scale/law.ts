import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'map-scale',
  kind: 'definition',
  name: msg('law-map-scale'),
  statement: {
    novice: msg('law-map-scale-statement-novice'),
    school: msg('law-map-scale-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-map-scale-story-school') }, citations: [] },
});
