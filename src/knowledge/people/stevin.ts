import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q23696). */
export const STEVIN: Person = { name: msg('person-stevin'), born: 1548, died: 1620, wikidata: 'Q23696' };
