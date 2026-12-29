import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q1585). */
export const OHM: Person = { name: msg('person-ohm'), born: 1789, died: 1854, wikidata: 'Q1585' };
