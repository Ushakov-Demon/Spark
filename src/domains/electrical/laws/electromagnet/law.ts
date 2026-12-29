import { msg } from '../../../../knowledge/messages.js';
import { HENRY } from '../../../../knowledge/people/henry.js';
import { OERSTED } from '../../../../knowledge/people/oersted.js';
import { STURGEON } from '../../../../knowledge/people/sturgeon.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'electromagnet',
  kind: 'law',
  name: msg('law-electromagnet'),
  statement: {
    novice: msg('law-electromagnet-statement-novice'),
    school: msg('law-electromagnet-statement-school'),
  },
  history: {
    people: [OERSTED, STURGEON, HENRY],
    role: 'discovered',
    when: '1820–1830',
    story: {
      school: msg('law-electromagnet-story-school'),
    },
    citations: [
      { source: 'wikipedia-electromagnet', locator: 'History', claim: 'Ørsted discovered in 1820 that electric currents create magnetic fields' },
      { source: 'wikipedia-electromagnet', locator: 'History', claim: 'William Sturgeon invented the electromagnet in 1824' },
      { source: 'wikipedia-electromagnet', locator: 'History', claim: 'from 1830 Joseph Henry wound multiple layers of insulated wire, magnets with thousands of turns' },
      { source: 'wikipedia-electromagnet', locator: 'lead; Physics', claim: 'the field is proportional to the current and to the number of turns; a core can increase it to thousands of times that of the coil alone' },
    ],
  },
  limits: {
    school: msg('law-electromagnet-limits-school'),
  },
});
