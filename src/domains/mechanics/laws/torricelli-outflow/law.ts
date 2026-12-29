import { msg } from '../../../../knowledge/messages.js';
import { TORRICELLI } from '../../../../knowledge/people/torricelli.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'torricelli-outflow',
  kind: 'law',
  name: msg('law-torricelli-outflow'),
  statement: {
    novice: msg('law-torricelli-outflow-statement-novice'),
    school: msg('law-torricelli-outflow-statement-school'),
  },
  history: {
    people: [TORRICELLI],
    role: 'discovered',
    when: msg('law-torricelli-outflow-history-when'),
    story: {
      school: msg('law-torricelli-outflow-story-school'),
    },
    citations: [
      { source: 'wikipedia-torricelli-law', locator: 'lead', claim: 'v = √(2gh), the speed a body would acquire falling freely from h' },
      { source: 'wikipedia-torricelli-law', locator: 'lead', claim: 'discovered (though not in this form) by Evangelista Torricelli in 1643; a particular case of Bernoulli’s principle' },
      { source: 'wikidata', locator: 'Q102490 (P569, P570)', claim: 'life dates (1608 – 1647)' },
    ],
  },
  limits: {
    school: msg('law-torricelli-outflow-limits-school'),
  },
});
