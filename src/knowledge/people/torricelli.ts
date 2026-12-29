import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q102490). */
export const TORRICELLI: Person = { name: msg('person-torricelli'), born: 1608, died: 1647, wikidata: 'Q102490' };
