import { msg } from '../../../../knowledge/messages.js';
import { HELMHOLTZ } from '../../../../knowledge/people/helmholtz.js';
import { JOULE } from '../../../../knowledge/people/joule.js';
import { MAYER } from '../../../../knowledge/people/mayer.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'energy-conservation',
  kind: 'law',
  name: msg('law-energy-conservation'),
  statement: {
    novice: msg('law-energy-conservation-statement-novice'),
    school: msg('law-energy-conservation-statement-school'),
    advanced: msg('law-energy-conservation-statement-advanced'),
    expert: msg('law-energy-conservation-statement-expert'),
  },
  history: {
    people: [MAYER, JOULE, HELMHOLTZ],
    role: 'discovered',
    when: '1842–1847',
    work: 'H. Helmholtz, «Über die Erhaltung der Kraft» (1847)',
    story: {
      novice: msg('law-energy-conservation-story-novice'),
      school: msg('law-energy-conservation-story-school'),
      advanced: msg('law-energy-conservation-story-advanced'),
    },
    citations: [
      { source: 'wikipedia-energy-conservation', locator: 'History', claim: 'Mayer stated the principle in its modern form in 1842; quantitative monograph in 1845' },
      { source: 'wikipedia-energy-conservation', locator: 'History', claim: 'Joule independently discovered the mechanical equivalent in 1843 (paddle-wheel experiment)' },
      { source: 'wikipedia-energy-conservation', locator: 'History', claim: 'Colding did similar work, little known outside Denmark' },
      { source: 'wikipedia-energy-conservation', locator: 'History', claim: 'Helmholtz, "Über die Erhaltung der Kraft", 1847 — general acceptance' },
      { source: 'wikidata', locator: 'Q57171, Q8962, Q60024 (P569, P570)', claim: 'life dates' },
    ],
  },
  limits: {
    school: msg('law-energy-conservation-limits-school'),
  },
});
