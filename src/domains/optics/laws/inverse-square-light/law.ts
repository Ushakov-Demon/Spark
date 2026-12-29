import { msg } from '../../../../knowledge/messages.js';
import { KEPLER } from '../../../../knowledge/people/kepler.js';
import { LAMBERT } from '../../../../knowledge/people/lambert.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'inverse-square-light',
  kind: 'law',
  name: msg('law-inverse-square-light'),
  statement: {
    novice: msg('law-inverse-square-light-statement-novice'),
    school: msg('law-inverse-square-light-statement-school'),
  },
  history: {
    people: [KEPLER, LAMBERT],
    role: 'discovered',
    when: '1604, 1760',
    work: 'Ad Vitellionem paralipomena (1604); Photometria (1760)',
    story: { school: msg('law-inverse-square-light-story-school') },
    citations: [
      { source: 'wikipedia-inverse-square-law', locator: 'History', claim: 'in Ad Vitellionem paralipomena (1604), Book 1, proposition 9, Kepler argued that the spreading of light from a point source obeys an inverse square law' },
      { source: 'wikipedia-photometria', locator: 'Lead / Contents', claim: 'published by Lambert in 1760; demonstrated the inverse square from a point source and the cosine of the incidence angle; Lambert established the second law, previous workers had pronounced the first' },
      { source: 'wikidata', locator: 'Q8963 (P569, P570)', claim: 'life dates (1571 – 1630)' },
      { source: 'wikidata', locator: 'Q122999 (P569, P570)', claim: 'life dates (1728 – 1777)' },
    ],
  },
  limits: {
    school: msg('law-inverse-square-light-limits-school'),
  },
});
