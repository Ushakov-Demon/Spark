import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'luminous-efficacy',
  kind: 'definition',
  name: msg('law-luminous-efficacy'),
  statement: {
    novice: msg('law-luminous-efficacy-statement-novice'),
    school: msg('law-luminous-efficacy-statement-school'),
  },
  history: { people: [], role: 'associated', when: '—', story: { school: msg('law-luminous-efficacy-story-school') }, citations: [{ source: 'wikipedia-luminous-efficacy', locator: 'Lighting efficiency, Examples', claim: 'incandescent lamps 8–14 lm/W, LED lamps 75–217 lm/W' }] },
});
