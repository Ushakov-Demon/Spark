import { msg } from '../../../../knowledge/messages.js';
import { KIRCHHOFF } from '../../../../knowledge/people/kirchhoff.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'parallel',
  kind: 'law',
  name: msg('law-parallel'),
  statement: {
    novice: msg('law-parallel-statement-novice'),
    school: msg('law-parallel-statement-school'),
  },
  history: {
    people: [KIRCHHOFF],
    role: 'discovered',
    when: '1845',
    story: { school: msg('law-series-story-school') },
    citations: [
      { source: 'wikipedia-kirchhoff', locator: 'lead', claim: 'first described in 1845 by Gustav Kirchhoff' },
      { source: 'wikipedia-kirchhoff', locator: 'Kirchhoff’s current law', claim: 'the algebraic sum of currents in a network of conductors meeting at a point is zero' },
      { source: 'wikipedia-kirchhoff', locator: 'Kirchhoff’s voltage law', claim: 'the directed sum of the potential differences around any closed loop is zero' },
      { source: 'wikidata', locator: 'Q76508 (P569, P570)', claim: 'life dates' },
    ],
  },
});
