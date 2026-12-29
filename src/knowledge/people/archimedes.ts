import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q8739). */
export const ARCHIMEDES: Person = { name: msg('person-archimedes'), born: -287, died: -212, wikidata: 'Q8739' };
