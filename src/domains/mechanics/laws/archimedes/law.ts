import { msg } from '../../../../knowledge/messages.js';
import { ARCHIMEDES } from '../../../../knowledge/people/archimedes.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'archimedes',
  kind: 'law',
  name: msg('law-archimedes'),
  statement: {
    novice: msg('law-archimedes-statement-novice'),
    school: msg('law-archimedes-statement-school'),
  },
  history: {
    people: [ARCHIMEDES],
    role: 'discovered',
    when: msg('law-archimedes-history-when'),
    work: 'Про плаваючі тіла (On Floating Bodies)',
    story: {
      school: msg('law-archimedes-story-school'),
    },
    citations: [
      { source: 'wikipedia-archimedes-principle', locator: 'Lead / History', claim: 'stated in On Floating Bodies, c. 246 BC' },
      { source: 'wikipedia-archimedes-principle', locator: 'History', claim: 'the widespread tale of “Eureka” and the gold crown: he measured its volume by the displaced water' },
      { source: 'wikidata', locator: 'Q8739 (P569, P570)', claim: 'life dates (c. 287 – 212 BC)' },
    ],
  },
  limits: {
    school: msg('law-archimedes-limits-school'),
  },
});
