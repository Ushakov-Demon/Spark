import { NUMBER_LOCALE, type Locale, type LocalizedText } from '../knowledge/i18n.js';
import type { CommandHandler } from '../core/commands.js';
import type { ExperimentLogEntry } from '../core/experiment.js';
import { entityId } from '../core/ids.js';
import { err, ok } from '../core/result.js';
import { ZERO_CELSIUS_IN_KELVIN } from '../core/units.js';
import type { SystemState } from '../core/state.js';
import type { MeasurementRecord } from '../core/trace.js';
import { COMPONENTS, NACL_SOLUTE } from '../components/index.js';
import { G } from '../domains/mechanics/constants.js';
import { bodyMass, isThermalBody, type ThermalBody } from '../domains/thermal/entities.js';
import { solutionDensity, soluteBehaviour } from '../domains/thermal/mixture.js';
import { SCALES } from '../equipment/scales.js';
import { VESSELS, type VesselId } from '../equipment/vessels.js';
import { msg, t } from '../knowledge/messages.js';
import { SUBSTANCES, type SubstanceId } from '../substances/catalog.js';
import type { SubstanceItem } from '../substances/types.js';
import { LAB_VESSEL_ID, SAMPLE_ID } from './thermal-lab.js';
import { apply } from '../domains/apply.js';
import { forceDivision, forceInstrument } from './bench-kit.js';
import { imperialSize } from './control-units.js';
import { degreesShown, displayUnits, temperatureText } from './display-units.js';

/**
 * Measuring what is in the vessel and what a body weighs in air and in a
 * liquid: the level by the vessel's marks (a measuring cylinder), and a
 * dynamometer. Bodies float or sink by their density (Archimedes), and the
 * level shows the water they push aside.
 */

const ICE_DENSITY = COMPONENTS.water.phases.solid!.density!.value;
const WATER_DENSITY = COMPONENTS.water.phases.liquid!.density!.value;

const substanceOf = (b: ThermalBody): SubstanceItem | undefined => {
  const id = b.params.substance as SubstanceId | undefined;
  return id && id in SUBSTANCES ? SUBSTANCES[id] : undefined;
};

/** Density of the liquid in the vessel (what bodies float in), kg/m³; null — nothing liquid (all frozen). */
export function liquidDensity(state: SystemState): number | null {
  const b = state.entities[entityId(SAMPLE_ID)];
  if (!b || !isThermalBody(b)) return null;
  const mix = b.state.mixture;
  // (Liquid is what is not ice or crystals: water and all dissolved — alcohol with glycerol has no water at all.)
  if (mix) return mix.water - mix.ice + (mix.salt - mix.crystals) > 1e-9 ? solutionDensity(mix) : null;
  if ((b.state.solidFraction ?? 0) >= 1) return null;
  return substanceOf(b)?.liquid.density.value ?? WATER_DENSITY;
}

/** Density of a body put into the liquid, kg/m³ (ice when frozen, the solid itself for blocks). */
export function pieceDensity(piece: ThermalBody): number {
  // A closed hollow body (a stoppered test tube with sand): its mean density.
  if (piece.params.volume) return bodyMass(piece) / piece.params.volume;
  const sub = substanceOf(piece);
  if (!sub) return WATER_DENSITY;
  // A metal, salt: its own solid density, its melt's once molten.
  if (sub.melt) return (piece.state.solidFraction ?? 1) > 0 ? sub.liquid.density.value : (sub.melt.liquidDensity ?? sub.liquid.density).value;
  // While any of it is still solid (a melting cube), the solid part is what floats.
  const frozen = (piece.state.solidFraction ?? 0) > 0;
  return frozen ? (sub.freezing?.solidDensity?.value ?? ICE_DENSITY) : sub.liquid.density.value;
}

/** The share of a piece under the surface: < 1 — it floats; 1 — it sinks or rests on the bottom. */
export function pieceShare(state: SystemState, piece: ThermalBody): number {
  const rl = liquidDensity(state);
  const sub = substanceOf(piece);
  // A liquid layer (oil) is liquid, not a floating body; with nothing liquid around, everything rests.
  if (rl === null || (sub && !sub.category.startsWith('solid.') && (piece.state.solidFraction ?? 0) <= 0)) return 1;
  return apply('mechanics.submerged-share', pieceDensity(piece), rl);
}

/**
 * How close to the liquid's density a body floats inside the liquid — neither sinking nor coming up: within
 * this share. An estimate: a few grains of sand more or less in a test tube (≈ 0.05 g of ≈ 8 g); a body a bit
 * denser sinks slowly, a bit lighter comes up slowly, and in a lesson's minutes neither shows.
 */
export const FLOATS_INSIDE = { value: 0.005, unit: '', verification: 'estimate', note: 'Estimate: a few grains of sand in a test tube; slower drift is not seen in a lesson.' } as const;

/** Does the body float inside the liquid — under the surface, off the bottom (its density that of the liquid)? */
export function floatsInside(state: SystemState, piece: ThermalBody): boolean {
  const rl = liquidDensity(state);
  return rl !== null && Math.abs(pieceDensity(piece) - rl) / rl <= FLOATS_INSIDE.value;
}

/**
 * The volume up to the liquid level, m³: the liquid, the ice floating in it, the bodies under it.
 * A floating body (and ice) pushes aside its own mass of liquid — so melting ice does not raise the level.
 */
export function levelVolume(state: SystemState): number {
  const b = state.entities[entityId(SAMPLE_ID)];
  if (!b || !isThermalBody(b)) return 0;
  const rl = liquidDensity(state);
  let v = 0;
  const mix = b.state.mixture;
  if (mix) {
    const solution = mix.water - mix.ice + mix.salt - mix.crystals;
    const rs = rl ?? WATER_DENSITY;
    // Crystals on the bottom by their own density; ice floats (pushes aside its mass of liquid).
    const crystals = mix.solutes.reduce((a, s) => a + s.crystals / (soluteBehaviour(s.component)?.density ?? WATER_DENSITY), 0);
    v += solution / rs + crystals + (rl ? mix.ice / rl : mix.ice / ICE_DENSITY);
  } else {
    const sub = substanceOf(b);
    const m = bodyMass(b);
    const s = b.state.solidFraction ?? 0;
    // A metal or salt in a crucible: the solid part by its own density, the melt by the melt's (the solid sinks in it).
    if (sub?.melt) v += (m * s) / sub.liquid.density.value + (m * (1 - s)) / (sub.melt.liquidDensity ?? sub.liquid.density).value;
    else {
      const liquid = sub?.liquid.density.value ?? WATER_DENSITY;
      const solid = sub?.freezing?.solidDensity?.value ?? ICE_DENSITY;
      v += (m * (1 - s)) / liquid + (rl ? (m * s) / rl : (m * s) / solid);
    }
  }
  for (const e of Object.values(state.entities)) {
    if (!isThermalBody(e) || !e.id.startsWith(`${SAMPLE_ID}+`)) continue;
    const share = pieceShare(state, e);
    const sub = substanceOf(e);
    const isLayer = sub && !sub.category.startsWith('solid.') && (e.state.solidFraction ?? 0) <= 0.5;
    if (isLayer) v += bodyMass(e) / (sub?.liquid.density.value ?? WATER_DENSITY);
    else v += share < 1 && rl ? bodyMass(e) / rl : bodyMass(e) / pieceDensity(e);
  }
  return v;
}

// ---------------------------------------------------------------- commands

/** Look at the marks: the level of the liquid in the vessel (a measuring cylinder). */
export interface LevelCommand {
  readonly type: 'lab.read-level';
  /** The vessel and its capacity, L: whose marks are read, and where they end. */
  readonly vessel: string;
  readonly size: number;
}

/** Hang a body on the dynamometer — in the air, or lowered into the liquid in the vessel (it is not left there). */
export interface HangCommand {
  readonly type: 'lab.hang';
  readonly substance: string;
  readonly mass: number; // kg
  readonly into: 'air' | 'liquid';
  /** What the body is called ("невідомий брусок"), instead of its substance's name. */
  readonly label?: LocalizedText;
  /** A box-shaped body of its own size (its edges — length, width, height, m): drawn so, not as a generic block. */
  readonly box?: readonly [number, number, number];
}


export const levelCommand: CommandHandler<LevelCommand> = {
  type: 'lab.read-level',
  apply(state, c) {
    const item = VESSELS[c.vessel as VesselId];
    if (!item) return err(msg('measuring-level-command-apply', { vessel: c.vessel }));
    const division = item.spec.graduation?.value;
    if (!division) return err(msg('measuring-no-marks', { name: (l: Locale) => item.name[l], lower: (l: Locale) => item.name[l].toLowerCase() }));
    const exact = levelVolume(state);
    // Above the top mark there is nothing to read (and soon it overflows).
    const value = exact > (c.size / 1000) * 1.0001 ? null : Math.round(exact / division) * division;
    const record: MeasurementRecord = { kind: 'measurement', instrument: c.vessel, quantity: 'volume', value, exact, entities: [entityId(SAMPLE_ID)], inputs: { division } };
    return ok({ state, kind: 'measurement', externalEnergy: 0, trace: [record] });
  },
};

export const hangCommand: CommandHandler<HangCommand> = {
  type: 'lab.hang',
  apply(state, c) {
    const sub = SUBSTANCES[c.substance as SubstanceId];
    if (!sub || !sub.category.startsWith('solid.')) return err(msg('measuring-hang-command-apply'));
    if (!(c.mass > 0)) return err(msg('measuring-hang-command-apply-2'));
    const rb = sub.liquid.density.value;
    const volume = apply('mechanics.density-volume', c.mass, rb);
    const P = apply('mechanics.weight', c.mass, G);
    let exact = P;
    const inputs: Record<string, number> = { mass: c.mass, volume, g: G, P };
    if (c.into === 'liquid') {
      const rl = liquidDensity(state);
      if (rl === null) return err(msg('measuring-hang-command-apply-3'));
      // A body less dense than the liquid floats: the spring goes slack.
      const share = apply('mechanics.submerged-share', rb, rl);
      const F = apply('mechanics.buoyant-force', rl, G, share * volume);
      exact = Math.max(0, P - F);
      Object.assign(inputs, { rhoLiquid: rl, F, share });
    }
    // The instrument that suits the force (as on the benches): the lab dynamometer to 5 N, a force gauge beyond; slack — the dynamometer.
    const dyn = SCALES.dynamometer.spec.resolution.value;
    const division = exact > 0 ? forceDivision(exact) : dyn;
    const value = Math.round(exact / division) * division;
    inputs['division'] = division;
    const record: MeasurementRecord = { kind: 'measurement', instrument: exact > 0 ? forceInstrument(exact) : 'dynamometer', quantity: 'force', value, exact, entities: [], inputs };
    return ok({ state, kind: 'measurement', externalEnergy: 0, trace: [record] });
  },
};

/** The readings in a log, in order. */
export function readingsOf<C extends { type: string }>(log: readonly ExperimentLogEntry<C>[]): { readonly time: number; readonly command: C; readonly record: MeasurementRecord }[] {
  const out: { time: number; command: C; record: MeasurementRecord }[] = [];
  for (const e of log) {
    if (!e.ok) continue;
    for (const r of e.trace) if (r.kind === 'measurement') out.push({ time: e.time, command: e.command, record: r });
  }
  return out;
}

/** A reading in the protocol, by what it measures (the usual divisions: 1 hPa, 0.01 g, 1 mm, 0.01 s, the cylinder's own, 0.1 N). */
export function readingText(r: MeasurementRecord, locale: 'uk' | 'en'): string {
  if (r.quantity === 'pressure') return formatMeasured('pressure', r.value, 100, locale);
  if (r.quantity === 'mass') return formatMeasured('mass', r.value, 0.00001, locale);
  if (r.quantity === 'length') return formatMeasured('length', r.value, 0.001, locale);
  if (r.quantity === 'time') return formatMeasured('time', r.value, 0.01, locale);
  if (r.quantity === 'volume') return formatMeasured('volume', r.value, r.inputs?.['division'] ?? 1e-6, locale);
  if (r.quantity === 'area') return formatMeasured('area', r.value, r.inputs?.['division'] ?? 1e-6, locale);
  if (r.quantity === 'temperature') return formatMeasured('temperature', r.value, r.inputs?.['division'] ?? 1, locale);
  if (r.quantity === 'illuminance') return formatMeasured('illuminance', r.value, r.inputs?.['division'] ?? 1, locale);
  return formatMeasured('force', r.value, 0.1, locale);
}

/**
 * A reading in imperial / US units (the reader's setting): the mass in ounces or pounds, a length in inches or feet,
 * a volume in US fluid ounces or gallons, an area in square inches or feet — to the instrument's division turned into
 * that unit (at most three places). Null — a quantity that stays in SI (a force, a pressure, a time).
 */
function imperialReading(quantity: MeasurementRecord['quantity'], value: number, division: number, locale: 'uk' | 'en'): string | null {
  const pick = (units: readonly (readonly [string, number])[]): readonly [string, number] => units.find(([, size], i) => i === units.length - 1 || Math.abs(value) < units[i + 1]![1]) ?? units[0]!;
  const families: Partial<Record<MeasurementRecord['quantity'], readonly (readonly [string, number])[]>> = {
    mass: IMPERIAL.mass,
    length: IMPERIAL.length,
    volume: IMPERIAL.volume,
    area: IMPERIAL.area,
  };
  const family = families[quantity];
  if (!family) return null;
  const [id, size] = pick(family);
  const d = Math.min(3, Math.max(0, Math.ceil(-Math.log10(division / size) - 1e-9)));
  return `${new Intl.NumberFormat(NUMBER_LOCALE[locale], { minimumFractionDigits: d, maximumFractionDigits: d }).format(value / size)} ${t(locale, `unit-sym-${id}`)}`;
}

/** The imperial / US units a reading may be shown in, by quantity, each with its size in SI (from control-units' definitions). */
const IMPERIAL = {
  mass: [['oz', imperialSize('oz')], ['lb', imperialSize('lb')]],
  length: [['in', imperialSize('in')], ['ft', imperialSize('ft')]],
  volume: [['floz-us', imperialSize('floz-us')], ['gal-us', imperialSize('gal-us')]],
  area: [['in2', imperialSize('in') ** 2], ['ft2', imperialSize('ft') ** 2]],
} as const;

/** A reading as an instrument shows it: "1 657 г", "62 мл", "0,6 Н"; null — out of range. In the reader's units (display-units). */
export function formatMeasured(quantity: MeasurementRecord['quantity'], value: number | null, division: number, locale: 'uk' | 'en'): string {
  if (value === null) return quantity === 'volume' ? (t(locale, 'measuring-format-measured')) : t(locale, 'measuring-format-measured-2');
  // (A temperature is kept in kelvin and shown in the reader's scale, to the division.)
  if (quantity === 'temperature') {
    const d = Math.max(0, Math.round(-Math.log10(degreesShown(division))));
    return temperatureText(value - ZERO_CELSIUS_IN_KELVIN, locale, d);
  }
  if (displayUnits().system === 'imperial') {
    const shown = imperialReading(quantity, value, division, locale);
    if (shown) return shown;
  }
  // (From 2 m a length reads in metres: not «6 700,0 см».)
  if (quantity === 'length' && value >= 2) {
    const d = Math.min(2, Math.max(0, Math.round(-Math.log10(division))));
    return `${new Intl.NumberFormat(NUMBER_LOCALE[locale], { minimumFractionDigits: d, maximumFractionDigits: d }).format(value)} ${t(locale, 'unit-sym-m')}`;
  }
  const [k, unit] = quantity === 'mass' ? [1000, t(locale, 'unit-sym-g')] : quantity === 'volume' ? [1e6, t(locale, 'unit-sym-mL')] : quantity === 'length' ? [100, t(locale, 'unit-sym-cm')] : quantity === 'area' ? [1e4, t(locale, 'unit-sym-cm2')] : quantity === 'time' ? [1, t(locale, 'unit-sym-s')] : quantity === 'current' ? [1, t(locale, 'unit-sym-A')] : quantity === 'voltage' ? [1, t(locale, 'unit-sym-V')] : quantity === 'resistance' ? [1, t(locale, 'unit-sym-ohm')] : quantity === 'pressure' ? [0.01, t(locale, 'measuring-format-measured-kunit')] : quantity === 'angle' ? [1, '°'] : quantity === 'turns' ? [1, t(locale, 'measuring-format-measured-kunit-2')] : quantity === 'ratio' ? [1, ''] : quantity === 'days' ? [1, t(locale, 'measuring-format-measured-kunit-3')] : quantity === 'illuminance' ? [1, t(locale, 'unit-sym-lx')] : [1, t(locale, 'unit-sym-N')];
  const digits = Math.max(0, Math.round(-Math.log10(division * k)));
  // (Turns are counted to a quarter: 4,75, but 12 — not 12,00.)
  const fraction = quantity === 'turns' ? { minimumFractionDigits: 0, maximumFractionDigits: 2 } : { minimumFractionDigits: digits, maximumFractionDigits: digits };
  return `${new Intl.NumberFormat(NUMBER_LOCALE[locale], fraction).format(value * k)}${unit === '°' || unit === '' ? '' : ' '}${unit}`;
}

export const MEASURING_COMMANDS = [levelCommand, hangCommand] as const;
