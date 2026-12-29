import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q307). */
export const GALILEO: Person = { name: msg('person-galileo'), born: 1564, died: 1642, wikidata: 'Q307' };
