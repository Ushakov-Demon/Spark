import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q8962). */
export const JOULE: Person = { name: msg('person-joule'), born: 1818, died: 1889, wikidata: 'Q8962' };
