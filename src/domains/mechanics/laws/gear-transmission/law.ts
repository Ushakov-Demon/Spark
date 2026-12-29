import { msg } from '../../../../knowledge/messages.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'gear-transmission',
  kind: 'law',
  name: msg('law-gear-transmission'),
  statement: {
    novice: msg('law-gear-transmission-statement-novice'),
    school: msg('law-gear-transmission-statement-school'),
  },
  history: {
    people: [],
    role: 'associated',
    when: msg('law-gear-transmission-history-when'),
    story: { school: msg('law-gear-transmission-story-school') },
    citations: [
      { source: 'wikipedia-gear-train', locator: 'Mechanical advantage; Idler gears', claim: '|ω_A|/|ω_B| = N_B/N_A; an idler reverses the direction and does not affect the ratio' },
      { source: 'wikipedia-antikythera', locator: 'lead', claim: '2nd century BC, at least 30 bronze gears' },
    ],
  },
});
