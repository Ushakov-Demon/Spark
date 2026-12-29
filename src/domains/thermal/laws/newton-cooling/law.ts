import { msg } from '../../../../knowledge/messages.js';
import { NEWTON } from '../../../../knowledge/people/newton.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'newton-cooling',
  kind: 'law',
  name: msg('law-newton-cooling'),
  statement: {
    novice: msg('law-newton-cooling-statement-novice'),
    school: msg('law-newton-cooling-statement-school'),
    advanced: msg('law-newton-cooling-statement-advanced'),
    expert: msg('law-newton-cooling-statement-expert'),
  },
  history: {
    people: [NEWTON],
    role: 'discovered',
    when: '1701',
    work: '«Scala graduum Caloris», Philosophical Transactions (анонімно / anonymously)',
    story: {
      novice: msg('law-newton-cooling-story-novice'),
      school: msg('law-newton-cooling-story-school'),
      advanced: msg('law-newton-cooling-story-advanced'),
    },
    citations: [
      { source: 'wikipedia-newton-cooling', locator: 'History', claim: 'Published anonymously in 1701 as "Scala graduum Caloris" in Philosophical Transactions' },
      { source: 'wikipedia-newton-cooling', locator: 'History', claim: 'Newton did not state the law in the modern form; confusion between heat and temperature' },
      { source: 'wikidata', locator: 'Q935 (P569, P570)', claim: 'life dates (Gregorian)' },
    ],
  },
  limits: {
    school: msg('law-newton-cooling-limits-school'),
  },
});
