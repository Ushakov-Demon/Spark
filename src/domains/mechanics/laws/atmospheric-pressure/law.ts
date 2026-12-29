import { msg } from '../../../../knowledge/messages.js';
import { PASCAL } from '../../../../knowledge/people/pascal.js';
import { TORRICELLI } from '../../../../knowledge/people/torricelli.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'atmospheric-pressure',
  kind: 'law',
  name: msg('law-atmospheric-pressure'),
  statement: {
    novice: msg('law-atmospheric-pressure-statement-novice'),
    school: msg('law-atmospheric-pressure-statement-school'),
  },
  history: {
    people: [TORRICELLI, PASCAL],
    role: 'discovered',
    when: '1643–1648',
    story: {
      school: msg('law-atmospheric-pressure-story-school'),
    },
    citations: [
      { source: 'wikipedia-barometer', locator: 'History', claim: 'Evangelista Torricelli is usually credited with inventing the mercury barometer in 1643; Middleton argues for 1644' },
      { source: 'wikipedia-barometer', locator: 'History', claim: 'in September 1648 Florin Périer carried a mercury barometer up the Puy de Dôme and found lower readings higher up, as Pascal predicted' },
      { source: 'wikipedia-barometer', locator: 'Aneroid barometers', claim: 'Lucien Vidi invented the aneroid barometer in 1844' },
      { source: 'wikipedia-atmospheric-pressure', locator: 'Standard atmosphere', claim: 'the standard atmosphere is 101 325 Pa (1013.25 hPa)' },
    ],
  },
  limits: {
    school: msg('law-atmospheric-pressure-limits-school'),
  },
});
