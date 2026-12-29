import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q43393). */
export const BOYLE: Person = { name: msg('person-boyle'), born: 1627, died: 1691, wikidata: 'Q43393' };
