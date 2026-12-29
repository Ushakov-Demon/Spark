import { msg } from '../../../../knowledge/messages.js';
import { ARCHIMEDES } from '../../../../knowledge/people/archimedes.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'lever',
  kind: 'law',
  name: msg('law-lever'),
  statement: {
    novice: msg('law-lever-statement-novice'),
    school: msg('law-lever-statement-school'),
  },
  history: {
    people: [ARCHIMEDES],
    role: 'discovered',
    when: msg('law-lever-history-when'),
    story: {
      school: msg('law-lever-story-school'),
    },
    citations: [
      { source: 'wikipedia-lever', locator: 'History', claim: 'the earliest remaining writings on levers date from the third century BC and were, by common belief, by Archimedes' },
      { source: 'wikipedia-lever', locator: 'History', claim: '“Give me a lever (long enough and a fulcrum on which to place it), and I shall move the world.”' },
      { source: 'wikipedia-lever', locator: 'Law of the lever', claim: 'the balance of moments about the fulcrum: F₁a = F₂b' },
    ],
  },
  limits: {
    school: msg('law-lever-limits-school'),
  },
});
