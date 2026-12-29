import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'power',
  kind: 'definition',
  name: msg('law-power'),
  statement: {
    novice: msg('law-power-statement-novice'),
    school: msg('law-power-statement-school'),
  },
  history: {
    people: [{ name: msg('person-power-people'), born: 1736, died: 1819, wikidata: 'Q9041' }],
    role: 'associated',
    when: msg('law-power-history-when'),
    story: {
      school: msg('law-power-story-school'),
    },
    citations: [{ source: 'wikipedia-horsepower', locator: 'History', claim: 'adopted in the late 18th century by James Watt to compare the output of steam engines with the power of draft horses; to sell engines to customers who used horses' }],
  },
});
