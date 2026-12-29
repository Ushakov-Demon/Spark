import { msg } from '../../../../knowledge/messages.js';
import { NEWTON } from '../../../../knowledge/people/newton.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'universal-gravitation',
  kind: 'law',
  name: msg('law-universal-gravitation'),
  statement: {
    novice: msg('law-universal-gravitation-statement-novice'),
    school: msg('law-universal-gravitation-statement-school'),
  },
  history: {
    people: [NEWTON],
    role: 'discovered',
    when: '1687',
    work: 'Philosophiæ Naturalis Principia Mathematica',
    story: { school: msg('law-universal-gravitation-story-school') },
    citations: [
      { source: 'wikipedia-newtons-law-of-gravitation', locator: 'Lead', claim: 'formulated in the Principia, first published on 5 July 1687' },
      { source: 'wikipedia-newtons-cannonball', locator: 'Lead', claim: 'a stone projected from the top of a high mountain; in the posthumously published 1728 De mundi systemate' },
      { source: 'wikidata', locator: 'Q935 (P569, P570)', claim: 'life dates (1643 – 1727)' },
    ],
  },
  limits: { school: msg('law-universal-gravitation-limits-school') },
});
