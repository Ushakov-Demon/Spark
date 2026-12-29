import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q1290). */
export const PASCAL: Person = { name: msg('person-pascal'), born: 1623, died: 1662, wikidata: 'Q1290' };
