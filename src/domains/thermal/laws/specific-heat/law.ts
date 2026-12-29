import { msg } from '../../../../knowledge/messages.js';
import { BLACK } from '../../../../knowledge/people/black.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'specific-heat',
  kind: 'definition',
  name: msg('law-specific-heat'),
  statement: {
    novice: msg('law-specific-heat-statement-novice'),
    school: msg('law-specific-heat-statement-school'),
    advanced: msg('law-specific-heat-statement-advanced'),
    expert: msg('law-specific-heat-statement-expert'),
  },
  history: {
    people: [BLACK],
    role: 'discovered',
    when: '1760',
    story: {
      novice: msg('law-specific-heat-story-novice'),
      school: msg('law-specific-heat-story-school'),
      advanced: msg('law-specific-heat-story-advanced'),
    },
    citations: [
      { source: 'wikipedia-joseph-black', locator: 'Lead', claim: 'Joseph Black was a Scottish physicist and chemist (born in Bordeaux)' },
      { source: 'wikipedia-joseph-black', locator: 'Specific heat', claim: 'In 1760 Black realised the specific heat relationship from mixing experiments' },
      { source: 'wikipedia-joseph-black', locator: 'Latent heat', claim: 'Latent heat deduced in 1761' },
      { source: 'wikipedia-joseph-black', locator: 'References', claim: 'Lectures on the Elements of Chemistry, ed. John Robison, 1807 edition cited' },
      { source: 'wikidata', locator: 'Q272512 (P569, P570)', claim: 'life dates' },
    ],
  },
});
