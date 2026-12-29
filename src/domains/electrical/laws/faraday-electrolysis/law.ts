import { msg } from '../../../../knowledge/messages.js';
import { FARADAY } from '../../../../knowledge/people/faraday.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'faraday-electrolysis',
  kind: 'law',
  name: msg('law-faraday-electrolysis'),
  statement: {
    novice: msg('law-faraday-electrolysis-statement-novice'),
    school: msg('law-faraday-electrolysis-statement-school'),
  },
  history: {
    people: [FARADAY],
    role: 'discovered',
    when: '1833–1834',
    story: {
      school: msg('law-faraday-electrolysis-story-school'),
    },
    citations: [
      { source: 'wikipedia-faraday-electrolysis', locator: 'Lead', claim: 'electrochemical research published by Michael Faraday in 1833 (reference dated 1834)' },
      { source: 'wikipedia-electrolysis', locator: 'History', claim: 'the word "electrolysis" introduced by Faraday in 1834, with electrode, electrolyte, anode, cathode, anion and cation' },
      { source: 'wikipedia-electrolysis', locator: 'History (1800)', claim: 'Nicholson and Carlisle demonstrated the first sustained electrolysis of water into hydrogen and oxygen' },
      { source: 'wikidata', locator: 'Q8750 (P569, P570)', claim: 'life dates' },
    ],
  },
});
