import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q472515). */
export const STURGEON: Person = { name: msg('person-sturgeon'), born: 1783, died: 1850, wikidata: 'Q472515' };
