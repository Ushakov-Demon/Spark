import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q157043). */
export const HENRY: Person = { name: msg('person-henry'), born: 1797, died: 1878, wikidata: 'Q157043' };
