import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q60024). */
export const HELMHOLTZ: Person = { name: msg('person-helmholtz'), born: 1821, died: 1894, wikidata: 'Q60024' };
