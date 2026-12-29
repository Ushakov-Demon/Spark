import { msg } from '../../../../knowledge/messages.js';
import { BLACK } from '../../../../knowledge/people/black.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'latent-heat',
  kind: 'law',
  name: msg('law-latent-heat'),
  statement: {
    novice: msg('law-latent-heat-statement-novice'),
    school: msg('law-latent-heat-statement-school'),
    expert: msg('law-latent-heat-statement-expert'),
  },
  history: {
    people: [BLACK],
    role: 'discovered',
    when: '1761',
    story: {
      novice: msg('law-latent-heat-story-novice'),
      school: msg('law-latent-heat-story-school'),
    },
    citations: [
      { source: 'wikipedia-joseph-black', locator: 'Latent heat', claim: 'In 1761 Black observed that heat applied at the melting/boiling point increases the amount of water/steam rather than the temperature; latent heat' },
      { source: 'wikidata', locator: 'Q272512 (P569, P570)', claim: 'life dates' },
    ],
  },
  limits: {
    school: msg('law-latent-heat-limits-school'),
  },
});
