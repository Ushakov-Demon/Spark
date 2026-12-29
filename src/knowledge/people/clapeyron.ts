import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q313551). */
export const CLAPEYRON: Person = { name: msg('person-clapeyron'), born: 1799, died: 1864, wikidata: 'Q313551' };
