import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'luminous-intensity',
  kind: 'definition',
  name: msg('law-luminous-intensity'),
  statement: {
    novice: msg('law-luminous-intensity-statement-novice'),
    school: msg('law-luminous-intensity-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-luminous-intensity-story-school') }, citations: [{ source: 'wikipedia-lumen', locator: 'Explanation', claim: '1 lm = 1 cd·sr; an isotropic one-candela source emits exactly 4π lumens' }] },
});
