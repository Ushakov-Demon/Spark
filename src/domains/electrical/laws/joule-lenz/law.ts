import { msg } from '../../../../knowledge/messages.js';
import { JOULE } from '../../../../knowledge/people/joule.js';
import { LENZ } from '../../../../knowledge/people/lenz.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'joule-lenz',
  kind: 'law',
  name: msg('law-joule-lenz'),
  statement: {
    novice: msg('law-joule-lenz-statement-novice'),
    school: msg('law-joule-lenz-statement-school'),
  },
  history: {
    people: [JOULE, LENZ],
    role: 'discovered',
    when: '1840–1842',
    story: {
      school: msg('law-joule-lenz-story-school'),
    },
    citations: [
      { source: 'wikipedia-joule-heating', locator: 'History', claim: 'first published in December 1840, an abstract in the Proceedings of the Royal Society' },
      { source: 'wikipedia-joule-heating', locator: 'History', claim: 'Resistive heating was independently studied by Heinrich Lenz in 1842' },
      { source: 'wikipedia-joule-heating', locator: 'Lead', claim: 'also known as the Joule–Lenz law' },
      { source: 'wikidata', locator: 'Q8962, Q154325 (P569, P570)', claim: 'life dates' },
    ],
  },
});
