import { msg } from '../../../../knowledge/messages.js';
import { HOOKE } from '../../../../knowledge/people/hooke.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'hooke',
  kind: 'law',
  name: msg('law-hooke'),
  statement: {
    novice: msg('law-hooke-statement-novice'),
    school: msg('law-hooke-statement-school'),
  },
  history: {
    people: [HOOKE],
    role: 'discovered',
    when: '1676–1678',
    story: {
      school: msg('law-hooke-story-school'),
    },
    citations: [
      { source: 'wikipedia-hookes-law', locator: 'History', claim: 'He first stated the law in 1676 as a Latin anagram' },
      { source: 'wikipedia-hookes-law', locator: 'History', claim: 'He published the solution of his anagram in 1678 as: ut tensio, sic vis ("as the extension, so the force")' },
      { source: 'wikidata', locator: 'Q46830 (P569, P570)', claim: 'life dates' },
    ],
  },
  limits: {
    school: msg('law-hooke-limits-school'),
  },
});
