import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q46830). */
export const HOOKE: Person = { name: msg('person-hooke'), born: 1635, died: 1703, wikidata: 'Q46830' };
