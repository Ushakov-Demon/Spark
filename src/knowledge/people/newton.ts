import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q935). */
export const NEWTON: Person = { name: msg('person-newton'), born: 1643, died: 1727, wikidata: 'Q935' };
