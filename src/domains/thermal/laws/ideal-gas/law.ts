import { msg } from '../../../../knowledge/messages.js';
import { CLAPEYRON } from '../../../../knowledge/people/clapeyron.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'ideal-gas',
  kind: 'law',
  name: msg('law-ideal-gas'),
  statement: {
    novice: msg('law-ideal-gas-statement-novice'),
    school: msg('law-ideal-gas-statement-school'),
  },
  history: {
    people: [CLAPEYRON],
    role: 'discovered',
    when: msg('law-ideal-gas-history-when'),
    story: { school: msg('law-ideal-gas-story-school') },
    citations: [
      { source: 'wikipedia-ideal-gas-law', locator: 'lead', claim: 'first stated by Benoît Paul Émile Clapeyron in 1834; p = ρ·R_specific·T, R_specific = R/M' },
      { source: 'wikidata', locator: 'Q313551 (P569, P570)', claim: 'life dates (1799 – 1864)' },
    ],
  },
  limits: { school: msg('law-ideal-gas-limits-school') },
});
