import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q8772). */
export const FOURIER: Person = { name: msg('person-fourier'), born: 1768, died: 1830, wikidata: 'Q8772' };
