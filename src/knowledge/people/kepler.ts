import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q8963). */
export const KEPLER: Person = { name: msg('person-kepler'), born: 1571, died: 1630, wikidata: 'Q8963' };
