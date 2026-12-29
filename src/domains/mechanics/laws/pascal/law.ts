import { msg } from '../../../../knowledge/messages.js';
import { PASCAL } from '../../../../knowledge/people/pascal.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'pascal',
  kind: 'law',
  name: msg('law-pascal'),
  statement: {
    novice: msg('law-pascal-statement-novice'),
    school: msg('law-pascal-statement-school'),
  },
  history: {
    people: [PASCAL],
    role: 'discovered',
    when: msg('law-pascal-history-when'),
    story: {
      school: msg('law-pascal-story-school'),
    },
    citations: [
      { source: 'wikipedia-pascal-law', locator: 'lead', claim: 'established by French mathematician Blaise Pascal in 1653 and published in 1663' },
      { source: 'wikipedia-pascal-law', locator: 'lead', claim: 'a pressure change at any point in a confined incompressible fluid is transmitted throughout the fluid' },
      { source: 'wikipedia-pascal-law', locator: 'Applications', claim: 'Pascal’s principle underlies the operation of the hydraulic press; F₂/F₁ = A₂/A₁' },
    ],
  },
  limits: {
    school: msg('law-pascal-limits-school'),
  },
});
