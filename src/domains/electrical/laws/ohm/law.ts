import { msg } from '../../../../knowledge/messages.js';
import { OHM } from '../../../../knowledge/people/ohm.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'ohm',
  kind: 'law',
  name: msg('law-ohm'),
  statement: {
    novice: msg('law-ohm-statement-novice'),
    school: msg('law-ohm-statement-school'),
  },
  history: {
    people: [OHM],
    role: 'discovered',
    when: '1827',
    work: 'Die galvanische Kette, mathematisch bearbeitet',
    story: {
      school: msg('law-ohm-story-school'),
      advanced: msg('law-ohm-story-advanced'),
    },
    citations: [
      { source: 'wikipedia-ohms-law', locator: 'History', claim: 'Ohm published his results in 1827 as the book Die galvanische Kette, mathematisch bearbeitet' },
      { source: 'wikipedia-ohms-law', locator: 'History', claim: 'He added test wires of varying length, diameter, and material to complete the circuit' },
      { source: 'wikipedia-ohms-law', locator: 'History', claim: 'Critics reacted with hostility; his work did not become widely accepted until the 1840s' },
      { source: 'wikipedia-ohms-law', locator: 'History', claim: 'Cavendish (1781) experimented with salt-solution-filled glass tubes; published by Maxwell in 1879' },
      { source: 'wikidata', locator: 'Q1585 (P569, P570)', claim: 'life dates' },
    ],
  },
  limits: {
    school: msg('law-ohm-limits-school'),
    advanced: msg('law-ohm-limits-advanced'),
  },
});
