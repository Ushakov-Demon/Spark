import { msg } from '../../../../knowledge/messages.js';
import { AMONTONS } from '../../../../knowledge/people/amontons.js';
import { COULOMB } from '../../../../knowledge/people/coulomb.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'friction',
  kind: 'law',
  name: msg('law-friction'),
  statement: {
    novice: msg('law-friction-statement-novice'),
    school: msg('law-friction-statement-school'),
  },
  history: {
    people: [AMONTONS, COULOMB],
    role: 'discovered',
    when: '1699–1785',
    story: {
      school: msg('law-friction-story-school'),
    },
    citations: [
      { source: 'wikipedia-friction', locator: 'History', claim: 'discovered by Leonardo da Vinci in 1493; his notebooks went unpublished' },
      { source: 'wikipedia-friction', locator: 'History', claim: 'rediscovered by Guillaume Amontons in 1699' },
      { source: 'wikipedia-friction', locator: 'History', claim: 'further developed by Charles-Augustin de Coulomb (1785)' },
      { source: 'wikipedia-friction', locator: 'Laws of dry friction', claim: 'The force of friction is directly proportional to the applied load; it is independent of the apparent area of contact' },
      { source: 'wikidata', locator: 'Q368121, Q81716 (P569, P570)', claim: 'life dates' },
    ],
  },
  limits: {
    school: msg('law-friction-limits-school'),
  },
});
