import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q76508). */
export const KIRCHHOFF: Person = { name: msg('person-kirchhoff'), born: 1824, died: 1887, wikidata: 'Q76508' };
