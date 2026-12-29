import { msg } from '../../../../knowledge/messages.js';
import { FARADAY } from '../../../../knowledge/people/faraday.js';
import { HENRY } from '../../../../knowledge/people/henry.js';
import { LENZ } from '../../../../knowledge/people/lenz.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'electromagnetic-induction',
  kind: 'law',
  name: msg('law-electromagnetic-induction'),
  statement: {
    novice: msg('law-electromagnetic-induction-statement-novice'),
    school: msg('law-electromagnetic-induction-statement-school'),
  },
  history: {
    people: [FARADAY, HENRY, LENZ],
    role: 'discovered',
    when: '1831–1834',
    story: {
      school: msg('law-electromagnetic-induction-story-school'),
    },
    citations: [
      { source: 'wikipedia-faraday-induction', locator: 'History', claim: 'Faraday’s notebook on August 29, 1831 describes the first demonstration of induction' },
      { source: 'wikipedia-faraday-induction', locator: 'History', claim: 'Joseph Henry made similar observations independently in 1832; Faraday published first' },
      { source: 'wikipedia-faraday-induction', locator: 'Lenz’s law', claim: 'formulated by Emil Lenz in 1834' },
      { source: 'wikipedia-faraday-induction', locator: 'Faraday’s law', claim: 'for a coil of N turns, ε = −N·dΦ/dt' },
    ],
  },
  limits: {
    school: msg('law-electromagnetic-induction-limits-school'),
  },
});
