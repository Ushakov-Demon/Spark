import { noteFormula } from '../core/trace.js';
import { ELECTRICAL_COMPUTE } from './electrical/laws/compute.js';
import { MECHANICS_COMPUTE } from './mechanics/laws/compute.js';
import { OPTICS_COMPUTE } from './optics/laws/compute.js';
import { THERMAL_COMPUTE } from './thermal/laws/compute.js';

/** Every formula's function by its id, from all the domains (made by `npm run domains`). */
export const COMPUTE = { ...MECHANICS_COMPUTE, ...ELECTRICAL_COMPUTE, ...THERMAL_COMPUTE, ...OPTICS_COMPUTE } as const;

/** The id of a formula in a domain (`mechanics.pressure`). */
export type FormulaId = keyof typeof COMPUTE;

/**
 * Apply a domain formula by its id and record it in the run: an experiment calls `apply('mechanics.pressure', P, S)`
 * instead of `pressure(P, S)`, and «Пояснити» and the notebook sheet take the laws from what was applied.
 */
export function apply<K extends FormulaId>(id: K, ...args: Parameters<(typeof COMPUTE)[K]>): ReturnType<(typeof COMPUTE)[K]> {
  const output = (COMPUTE[id] as (...a: unknown[]) => number)(...args);
  noteFormula({ kind: 'formula', formula: id, entities: [], args, output });
  return output as ReturnType<(typeof COMPUTE)[K]>;
}
