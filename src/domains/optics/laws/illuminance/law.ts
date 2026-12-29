import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'illuminance',
  kind: 'definition',
  name: msg('law-illuminance'),
  statement: {
    novice: msg('law-illuminance-statement-novice'),
    school: msg('law-illuminance-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-illuminance-story-school') }, citations: [{ source: 'wikipedia-lux', locator: 'Lead', claim: '1 lx = 1 lm/m² = 1 cd·sr/m²' }] },
});
