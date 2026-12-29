import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q319749). */
export const MARIOTTE: Person = { name: msg('person-mariotte'), born: 1620, died: 1684, wikidata: 'Q319749' };
