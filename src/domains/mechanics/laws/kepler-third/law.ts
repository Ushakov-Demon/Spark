import { msg } from '../../../../knowledge/messages.js';
import { KEPLER } from '../../../../knowledge/people/kepler.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'kepler-third',
  kind: 'law',
  name: msg('law-kepler-third'),
  statement: {
    novice: msg('law-kepler-third-statement-novice'),
    school: msg('law-kepler-third-statement-school'),
  },
  history: {
    people: [KEPLER],
    role: 'discovered',
    when: msg('law-kepler-third-history-when'),
    work: 'Harmonice Mundi (Гармонія світу)',
    story: { school: msg('law-kepler-third-story-school') },
    citations: [
      { source: 'wikipedia-kepler-laws', locator: 'Lead / Third law', claim: 'published in 1619 in Harmonice Mundi; T²/a³ the same for all objects orbiting the same primary' },
      { source: 'wikidata', locator: 'Q8963 (P569, P570)', claim: 'life dates (1571 – 1630)' },
    ],
  },
});
