import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q57171). */
export const MAYER: Person = { name: msg('person-mayer'), born: 1814, died: 1878, wikidata: 'Q57171' };
