import { msg } from '../../../../knowledge/messages.js';
import { BOYLE } from '../../../../knowledge/people/boyle.js';
import { MARIOTTE } from '../../../../knowledge/people/mariotte.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'boyle-mariotte',
  kind: 'law',
  name: msg('law-boyle-mariotte'),
  statement: {
    novice: msg('law-boyle-mariotte-statement-novice'),
    school: msg('law-boyle-mariotte-statement-school'),
  },
  history: {
    people: [BOYLE, MARIOTTE],
    role: 'discovered',
    when: msg('law-boyle-mariotte-history-when'),
    story: {
      school: msg('law-boyle-mariotte-story-school'),
    },
    citations: [
      { source: 'wikipedia-boyles-law', locator: 'lead', claim: 'pressure inversely proportional to the volume at constant temperature and amount of gas, in a closed system' },
      { source: 'wikipedia-boyles-law', locator: 'History', claim: 'Boyle published it in 1662; first noted by Richard Towneley and Henry Power' },
      { source: 'wikipedia-boyles-law', locator: 'History', claim: 'Mariotte discovered the same law independently of Boyle in 1679; called Mariotte’s law especially in France' },
      { source: 'wikidata', locator: 'Q43393, Q319749 (P569, P570)', claim: 'life dates (Boyle 1627 – 1691; Mariotte c. 1620 – 1684)' },
    ],
  },
  limits: {
    school: msg('law-boyle-mariotte-limits-school'),
  },
});
