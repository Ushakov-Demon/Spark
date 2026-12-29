import { msg } from '../../../../knowledge/messages.js';
import { HAGEN } from '../../../../knowledge/people/hagen.js';
import { POISEUILLE } from '../../../../knowledge/people/poiseuille.js';
import { defineLaw } from '../../../../knowledge/types.js';

export default defineLaw({
  id: 'hagen-poiseuille',
  kind: 'law',
  name: msg('law-hagen-poiseuille'),
  statement: {
    novice: msg('law-hagen-poiseuille-statement-novice'),
    school: msg('law-hagen-poiseuille-statement-school'),
  },
  history: {
    people: [HAGEN, POISEUILLE],
    role: 'discovered',
    when: msg('law-hagen-poiseuille-history-when'),
    story: {
      school: msg('law-hagen-poiseuille-story-school'),
    },
    citations: [
      { source: 'wikipedia-hagen-poiseuille', locator: 'lead', claim: 'Δp = 8μLQ/(πR⁴) for laminar flow of an incompressible Newtonian fluid in a long round pipe' },
      { source: 'wikipedia-hagen-poiseuille', locator: 'History', claim: 'derived experimentally and independently by Poiseuille and Hagen in 1838; published by Hagen in 1839, by Poiseuille in 1840–41 and 1846; Stokes’ theoretical justification in 1845' },
      { source: 'wikipedia-reynolds-number', locator: 'Flow in a pipe', claim: 'laminar flow occurs when Re_D < 2300' },
      { source: 'wikidata', locator: 'Q62726, Q550943 (P569, P570)', claim: 'life dates (Hagen 1797 – 1884; Poiseuille 1797 – 1869)' },
    ],
  },
  limits: {
    school: msg('law-hagen-poiseuille-limits-school'),
  },
});
