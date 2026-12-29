/**
 * The thermal formulas' functions: each in its own file, in the folder of its law (laws/<law>/<formula>.ts), beside
 * its description. The rules for those (all the domains keep them):
 * - `law` names the law's folder; `argSymbols` name the positional arguments of `compute`, so a trace record can be
 *   shown as "Q = … where c = …, m = …".
 * - Units: 'K' = absolute temperature, 'ΔK' = temperature difference (shown as °C to students, without the 273.15 shift).
 * - `curriculum` quotes the programme documents verbatim (curriculum.ts, see CURRICULA).
 * - Example answers were computed independently and are re-checked by tests. Texts are original (`spark`) and await
 *   review by a physics teacher.
 */
export * from './laws/functions.js';
