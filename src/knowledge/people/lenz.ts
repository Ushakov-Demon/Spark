import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q154325). */
export const LENZ: Person = { name: msg('person-lenz'), born: 1804, died: 1865, wikidata: 'Q154325' };
