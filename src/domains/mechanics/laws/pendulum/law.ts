import { msg } from '../../../../knowledge/messages.js';
import { GALILEO } from '../../../../knowledge/people/galileo.js';
import { HUYGENS } from '../../../../knowledge/people/huygens.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'pendulum',
  kind: 'law',
  name: msg('law-pendulum'),
  statement: {
    novice: msg('law-pendulum-statement-novice'),
    school: msg('law-pendulum-statement-school'),
  },
  history: {
    people: [GALILEO, HUYGENS],
    role: 'discovered',
    when: '1602–1673',
    story: {
      school: msg('law-pendulum-story-school'),
    },
    citations: [
      { source: 'wikipedia-pendulum', locator: 'History', claim: 'Galileo Galilei was the first to study the properties of pendulums, beginning around 1602; isochronism' },
      { source: 'wikipedia-pendulum', locator: 'History', claim: 'In 1673 Christiaan Huygens published his theory of the pendulum, Horologium Oscillatorium' },
      { source: 'wikipedia-pendulum', locator: 'Period of oscillation', claim: 'Daniel Bernoulli (1747) corrected for the lengthening of the period at a finite angle: 1 + θ₀²/16 + …' },
      { source: 'wikidata', locator: 'Q307, Q39599 (P569, P570)', claim: 'life dates' },
    ],
  },
  limits: {
    school: msg('law-pendulum-limits-school'),
  },
});
