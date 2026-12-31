import type { SourceId } from '../knowledge/types.js';

/**
 * The units a condition of an experiment may be put in, for the whole lab in one place: a condition names only its
 * own unit (`unit` of a number control), and the page offers the others of its family in the system of units the
 * reader chose in the settings — metric (g, m) or imperial/US customary (lb, ft); time belongs to both. Within the
 * system the experiment lets one choose the size (g, kg, t). The temperature scale is a setting of its own: it follows
 * the system (metric — °C, imperial — °F) unless set apart (°C, K or °F), and a temperature is shown in it alone.
 * The value is always kept in the condition's own unit; the engine computes in SI (the kelvin inside).
 *
 * The imperial units are exact by definition (the international yard and pound of 1959; the US gallon of
 * 231 cubic inches; the imperial pint); each names the source its number was checked against.
 */
export type UnitSystem = 'metric' | 'imperial';
export const UNIT_SYSTEMS: readonly UnitSystem[] = ['metric', 'imperial'];
/** The temperature scale: as the system has it, or one set apart. */
export type TemperatureScale = 'auto' | 'degC' | 'K' | 'degF';
export const TEMPERATURE_SCALES: readonly TemperatureScale[] = ['auto', 'degC', 'K', 'degF'];
/** The scale a temperature is shown in: the one set apart, or the system's own. */
export const scaleOf = (system: UnitSystem, scale: TemperatureScale): Exclude<TemperatureScale, 'auto'> => (scale !== 'auto' ? scale : system === 'imperial' ? 'degF' : 'degC');

/** A unit of a family: its symbol (`unit-sym-<id>` in units.ftl), its size in the family's base unit (base = shown·size + offset), and its system. */
interface UnitDef {
  readonly id: string;
  readonly size: number;
  /** Only temperatures: where the scale's zero is, in the base unit (°C). */
  readonly offset?: number;
  readonly system: UnitSystem | 'both';
  readonly source?: SourceId;
}

const LB = 0.45359237;
const YD = 0.9144;
const INCH = 0.0254;

/** The families, each in its base unit (kg, m, m³, °C, s, m/s, W, Pa). */
const FAMILIES: readonly (readonly UnitDef[])[] = [
  [
    { id: 'mg', size: 1e-6, system: 'metric' },
    { id: 'g', size: 1e-3, system: 'metric' },
    { id: 'kg', size: 1, system: 'metric' },
    { id: 't', size: 1000, system: 'metric' },
    { id: 'oz', size: 0.028349523125, system: 'imperial', source: 'wikipedia-ounce' },
    { id: 'lb', size: LB, system: 'imperial', source: 'wikipedia-international-yard-and-pound' },
    // The stone: 14 pounds.
    { id: 'st', size: 14 * LB, system: 'imperial', source: 'wikipedia-stone-unit' },
  ],
  [
    { id: 'mm', size: 1e-3, system: 'metric' },
    { id: 'cm', size: 1e-2, system: 'metric' },
    { id: 'm', size: 1, system: 'metric' },
    { id: 'km', size: 1000, system: 'metric' },
    { id: 'in', size: INCH, system: 'imperial', source: 'wikipedia-inch' },
    { id: 'ft', size: 0.3048, system: 'imperial', source: 'wikipedia-foot-unit' },
    { id: 'yd', size: YD, system: 'imperial', source: 'wikipedia-international-yard-and-pound' },
    { id: 'mi', size: 1609.344, system: 'imperial', source: 'wikipedia-mile' },
  ],
  [
    { id: 'mL', size: 1e-6, system: 'metric' },
    { id: 'L', size: 1e-3, system: 'metric' },
    { id: 'm3', size: 1, system: 'metric' },
    { id: 'floz-us', size: 29.5735295625e-6, system: 'imperial', source: 'wikipedia-fluid-ounce' },
    { id: 'pt-uk', size: 568.26125e-6, system: 'imperial', source: 'wikipedia-pint' },
    { id: 'gal-us', size: 3.785411784e-3, system: 'imperial', source: 'wikipedia-gallon' },
  ],
  [
    { id: 'degC', size: 1, system: 'both' },
    // °C = (°F − 32)·5/9; °C = K − 273.15.
    { id: 'degF', size: 5 / 9, offset: (-32 * 5) / 9, system: 'both', source: 'wikipedia-fahrenheit-scale' },
    { id: 'K', size: 1, offset: -273.15, system: 'both', source: 'wikipedia-kelvin' },
  ],
  [
    { id: 's', size: 1, system: 'both' },
    { id: 'min', size: 60, system: 'both' },
    { id: 'h', size: 3600, system: 'both' },
    { id: 'day', size: 86400, system: 'both' },
  ],
  [
    { id: 'm-per-s', size: 1, system: 'metric' },
    { id: 'km-per-h', size: 1 / 3.6, system: 'metric' },
    { id: 'km-per-s', size: 1000, system: 'metric' },
    { id: 'mph', size: 0.44704, system: 'imperial', source: 'wikipedia-miles-per-hour' },
  ],
  [
    { id: 'W', size: 1, system: 'metric' },
    { id: 'kW', size: 1000, system: 'metric' },
    // The imperial horsepower, 550 ft·lbf/s.
    { id: 'hp', size: 745.69987158227022, system: 'imperial', source: 'wikipedia-horsepower' },
  ],
];

/** A unit a condition may be put in, against the condition's own unit: own = shown·factor + offset. */
export interface ControlUnit {
  readonly id: string;
  readonly factor: number;
  readonly offset: number;
  /** Of both systems (time): offered, but not taken by itself while the system has its own. */
  readonly both: boolean;
}

const familyOf = (unit: string): readonly UnitDef[] | undefined => FAMILIES.find((f) => f.some((u) => u.id === unit));

/**
 * The units a condition in `unit` may be put in under the chosen system (the condition's own unit among them when
 * it is of that system); a temperature — only the chosen scale; none — a bare number, an angle, a unit with no
 * family: it is shown as it is.
 */
export function controlUnits(unit: string, system: UnitSystem, scale: TemperatureScale = 'auto'): readonly ControlUnit[] {
  const family = familyOf(unit);
  const own = family?.find((u) => u.id === unit);
  if (!family || !own) return [];
  const temperature = family.some((u) => u.id === 'degC');
  return family
    .filter((u) => (temperature ? u.id === scaleOf(system, scale) : u.system === system || u.system === 'both'))
    .map((u) => ({ id: u.id, factor: u.size / own.size, offset: ((u.offset ?? 0) - (own.offset ?? 0)) / own.size, both: u.system === 'both' }));
}

/** A number shown in `u`, in the condition's own unit. */
export const fromShown = (shown: number, u: ControlUnit): number => shown * u.factor + u.offset;
/** A value in the condition's own unit, as shown in `u`. */
export const toShown = (value: number, u: ControlUnit): number => (value - u.offset) / u.factor;

/** The size in SI of a unit of the families (a reading shown in imperial units uses the same definitions). */
export function imperialSize(id: string): number {
  const family = familyOf(id);
  const u = family?.find((x) => x.id === id);
  if (!u) throw new Error(`No unit ${id}`);
  return u.size;
}

/** Every unit symbol the families use (each needs `unit-sym-<id>` in units.ftl). */
export const UNIT_IDS: readonly string[] = FAMILIES.flatMap((f) => f.map((u) => u.id));
