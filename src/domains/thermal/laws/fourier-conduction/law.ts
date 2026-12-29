import { msg } from '../../../../knowledge/messages.js';
import { FOURIER } from '../../../../knowledge/people/fourier.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'fourier-conduction',
  kind: 'law',
  name: msg('law-fourier-conduction'),
  statement: {
    novice: msg('law-fourier-conduction-statement-novice'),
    school: msg('law-fourier-conduction-statement-school'),
    advanced: msg('law-fourier-conduction-statement-advanced'),
    expert: msg('law-fourier-conduction-statement-expert'),
  },
  history: {
    people: [FOURIER],
    role: 'discovered',
    when: '1807–1822',
    work: '«Théorie analytique de la chaleur» (1822)',
    story: {
      school: msg('law-fourier-conduction-story-school'),
      advanced: msg('law-fourier-conduction-story-advanced'),
    },
    citations: [
      { source: 'wikipedia-fourier', locator: 'The Analytic Theory of Heat', claim: 'Memoir On the Propagation of Heat in Solid Bodies presented 21 December 1807' },
      { source: 'wikipedia-fourier', locator: 'The Analytic Theory of Heat', claim: 'Théorie analytique de la chaleur published 1822' },
      { source: 'wikipedia-fourier', locator: 'The Analytic Theory of Heat', claim: 'Fourier based his reasoning on Newton’s law of cooling' },
      { source: 'wikidata', locator: 'Q8772 (P569, P570)', claim: 'life dates' },
    ],
  },
});
