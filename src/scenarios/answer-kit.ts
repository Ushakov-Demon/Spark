import type { MeasurementRecord } from '../core/trace.js';
import { sig } from '../explain/format.js';
import type { Locale } from '../knowledge/i18n.js';
import { t } from '../knowledge/messages.js';
import { formatMeasured } from './measuring.js';
import type { PresetRun } from './preset-answers.js';

/**
 * What the answers of the experiments in the vessel are written with, wherever they live (src/scenarios/preset-answers.ts,
 * a module's answer.ts): the run's readings of one quantity, and the numbers as the lab's instruments give them. Not
 * for the cards: it brings the instruments' formatting with it.
 */
export type Reading = NonNullable<PresetRun['readings']>[number];

/** The run's readings of one quantity (the scales' masses, the cylinder's levels, the dynamometer's forces), in their order. */
export const readingsOf = (run: PresetRun, q: MeasurementRecord['quantity']): Reading[] => (run.readings ?? []).filter((r) => r.record.quantity === q && r.record.value !== null);
/** A volume in millilitres, to three figures. */
export const mL = (m3: number, l: Locale): string => `${sig(m3 * 1e6, 3, l)} ${t(l, 'unit-sym-mL')}`;
/** A mass in grams, to four figures. */
export const grams = (kg: number, l: Locale): string => `${sig(kg * 1000, 4, l)} ${t(l, 'unit-sym-g')}`;
/** A force as the dynamometer shows it: to its 0.1 N division. */
export const newtons = (n: number, l: Locale): string => formatMeasured('force', n, 0.1, l);
