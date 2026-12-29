import { msg } from '../../../../knowledge/messages.js';
import { ARCHIMEDES } from '../../../../knowledge/people/archimedes.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'pulley',
  kind: 'law',
  name: msg('law-pulley'),
  statement: {
    novice: msg('law-pulley-statement-novice'),
    school: msg('law-pulley-statement-school'),
  },
  history: {
    people: [ARCHIMEDES],
    role: 'associated',
    when: msg('law-pulley-history-when'),
    story: {
      school: msg('law-pulley-story-school'),
    },
    citations: [
      { source: 'wikipedia-pulley', locator: 'History', claim: 'Twelfth Dynasty Egypt; Hero of Alexandria — six simple machines; Plutarch on Archimedes and the ship' },
      { source: 'wikipedia-pulley', locator: 'Mechanical advantage', claim: 'a fixed pulley changes the direction of the force; a single movable pulley has a mechanical advantage of two; the advantage equals the number of supporting rope sections' },
    ],
  },
  limits: {
    school: msg('law-pulley-limits-school'),
  },
});
