import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q44412). */
export const OERSTED: Person = { name: msg('person-oersted'), born: 1777, died: 1851, wikidata: 'Q44412' };
