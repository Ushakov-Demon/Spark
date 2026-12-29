import { msg } from '../../../../knowledge/messages.js';
import { BLACK } from '../../../../knowledge/people/black.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'heat-balance',
  kind: 'law',
  name: msg('law-heat-balance'),
  statement: {
    novice: msg('law-heat-balance-statement-novice'),
    school: msg('law-heat-balance-statement-school'),
    advanced: msg('law-heat-balance-statement-advanced'),
  },
  history: {
    people: [BLACK],
    role: 'associated',
    when: '1760',
    story: {
      novice: msg('law-heat-balance-story-novice'),
      school: msg('law-heat-balance-story-school'),
    },
    citations: [{ source: 'wikipedia-joseph-black', locator: 'Specific heat', claim: 'Black studied mixing of substances at different temperatures (1760)' }],
  },
  limits: {
    school: msg('law-heat-balance-limits-school'),
  },
});
