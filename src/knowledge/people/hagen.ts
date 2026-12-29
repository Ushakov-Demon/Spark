import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q62726). */
export const HAGEN: Person = { name: msg('person-hagen'), born: 1797, died: 1884, wikidata: 'Q62726' };
