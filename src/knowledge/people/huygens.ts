import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q39599). */
export const HUYGENS: Person = { name: msg('person-huygens'), born: 1629, died: 1695, wikidata: 'Q39599' };
