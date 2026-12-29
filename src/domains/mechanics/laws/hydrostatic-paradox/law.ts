import { msg } from '../../../../knowledge/messages.js';
import { STEVIN } from '../../../../knowledge/people/stevin.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'hydrostatic-paradox',
  kind: 'law',
  name: msg('law-hydrostatic-paradox'),
  statement: {
    novice: msg('law-hydrostatic-paradox-statement-novice'),
    school: msg('law-hydrostatic-paradox-statement-school'),
  },
  history: {
    people: [STEVIN],
    role: 'discovered',
    when: msg('law-hydrostatic-paradox-history-when'),
    story: {
      school: msg('law-hydrostatic-paradox-story-school'),
    },
    citations: [
      { source: 'wikipedia-stevin', locator: 'Mechanics', claim: 'Stevin discovered the hydrostatic paradox: the pressure in a liquid is independent of the shape of the vessel and the area of the base, but depends solely on its height' },
      { source: 'wikipedia-stevin', locator: 'Publications', claim: 'De Beghinselen des Waterwichts (Principles on the weight of water), 1586, on hydrostatics' },
    ],
  },
  limits: {
    school: msg('law-hydrostatic-paradox-limits-school'),
  },
});
