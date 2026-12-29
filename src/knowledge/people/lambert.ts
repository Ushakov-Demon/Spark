import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q122999). */
export const LAMBERT: Person = { name: msg('person-lambert'), born: 1728, died: 1777, wikidata: 'Q122999' };
