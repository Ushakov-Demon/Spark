import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q8750). */
export const FARADAY: Person = { name: msg('person-faraday'), born: 1791, died: 1867, wikidata: 'Q8750' };
