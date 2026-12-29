import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q272512). */
export const BLACK: Person = { name: msg('person-black'), born: 1728, died: 1799, wikidata: 'Q272512' };
