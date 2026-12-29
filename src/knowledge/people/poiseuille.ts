import { msg } from '../messages.js';
import type { Person } from '../types.js';

/** Who took part in a law's history: the dates of their life from Wikidata (Q550943). */
export const POISEUILLE: Person = { name: msg('person-poiseuille'), born: 1797, died: 1869, wikidata: 'Q550943' };
