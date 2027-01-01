import type { MeasurementRecord } from '../core/trace.js';
import { COMPONENTS, molarMass as molarMassOf } from '../components/index.js';
import { createCommandRegistry } from '../core/commands.js';
import { createExperimentSession } from '../core/experiment.js';
import type { Simulation } from '../core/simulation.js';
import type { SystemState } from '../core/state.js';
import { kilograms, seconds, ZERO_CELSIUS_IN_KELVIN } from '../core/units.js';
import { isSupply } from '../domains/electrical/entities.js';
import { bodyEnergy, isThermalBody } from '../domains/thermal/entities.js';
import { formatDuration, formatQuantity, sig } from '../explain/format.js';
import type { Locale } from '../knowledge/i18n.js';
import { t, t as tl } from '../knowledge/messages.js';
import { LAB_COMMANDS, type LabCommand } from './lab-knowledge.js';
import { formatMeasured } from './measuring.js';
import type { PresetRun } from './preset-answers.js';
import { LAB_VESSEL_ID, labGoalReached, labSetup, sampleOf, type LabParams } from './thermal-lab.js';

/**
 * What the answers of the experiments in the vessel are written with, wherever they live (src/scenarios/preset-answers.ts,
 * a module's answer.ts): the run's readings of one quantity, the numbers as the lab's instruments give them, what a
 * step's states tell (the sample's temperature, the first ice, a plateau, the current, the block put in) and a second
 * run «in the mind». Not for the cards: it brings the instruments and the lab with it.
 */
export type Reading = NonNullable<PresetRun['readings']>[number];

/** The run's readings of one quantity (the scales' masses, the cylinder's levels, the dynamometer's forces), in their order. */
export const readingsOf = (run: PresetRun, q: MeasurementRecord['quantity']): Reading[] => (run.readings ?? []).filter((r) => r.record.quantity === q && r.record.value !== null);
/** A volume in millilitres, to three figures. */
export const mL = (m3: number, l: Locale): string => `${sig(m3 * 1e6, 3, l)} ${t(l, 'unit-sym-mL')}`;
/** A mass in grams, to four figures. */
export const grams = (kg: number, l: Locale): string => `${sig(kg * 1000, 4, l)} ${t(l, 'unit-sym-g')}`;
/** A force as the instrument shows it: to its division (the dynamometer's 0.1 N unless told). */
export const newtons = (n: number, l: Locale, division = 0.1): string => formatMeasured('force', n, division, l);
/** The coarsest division among force readings, N (a force gauge reads coarser than the dynamometer): for their numbers and their error. */
export const forceStep = (records: readonly (MeasurementRecord | undefined)[]): number => Math.max(...records.map((r) => r?.inputs?.['division'] ?? 0.1));

export type Step = PresetRun['steps'][number];
/** A temperature in kelvins, as °C to three figures (with a true minus). */
export const celsius = (k: number, l: Locale) => `${sig(k - ZERO_CELSIUS_IN_KELVIN, 3, l).replace('-', '−')} °C`;
/** A duration in words. */
export const duration = (s: number, l: Locale) => formatDuration(s, l);
/** Current in readable units: 27 мкА, 35 мА, 1,67 А. */
export const amps = (amps: number, l: Locale) =>
  amps < 1e-3 ? `${sig(amps * 1e6, 2, l)} ${tl(l, 'unit-sym-uA')}` : amps < 0.1 ? `${sig(amps * 1e3, 2, l)} ${tl(l, 'unit-sym-mA')}` : formatQuantity(amps, 'A', { locale: l, level: 'school' });
/** A quantity in its unit, as the school level writes it. */
export const quantity = (v: number, unit: string, l: Locale) => formatQuantity(v, unit, { locale: l, level: 'school' });
/** When a step reached its goal, s from its start (or how long it ran). */
export const reachedAt = (s: Step) => (s.status.kind === 'reached' || s.status.kind === 'decomposes' ? s.status.at : s.result.final.time - s.result.initial.time);
/** When a step reached its goal, s from its start; Infinity — it never did (it stalled: the heater too weak for so much). */
export const goalTime = (s: Step) => (s.status.kind === 'reached' || s.status.kind === 'decomposes' ? s.status.at : Infinity);
/** A time to the goal in words — or that it never got there. */
export const durationOrNever = (t: number, l: Locale) => (Number.isFinite(t) ? formatDuration(t, l) : tl(l, 'answer-kit-never'));
/** The sample's temperature in a state, K. */
export const sampleTemp = (st: SystemState) => sampleOf(st).state.temperature;
/** The sample's mass in a state, kg (a solution's water and salt together). */
export const bodyMassOf = (st: SystemState) => { const b = sampleOf(st); return 'mixture' in b.state && b.state.mixture ? b.state.mixture.water + b.state.mixture.salt : b.params.mass; };
/** 0 °C in kelvins. */
export const K0 = ZERO_CELSIUS_IN_KELVIN;
/** A dissolved component's molar mass, kg/mol. */
export const soluteMolarMass = (id: string) => molarMassOf(COMPONENTS[id as keyof typeof COMPONENTS]) ?? 1;
/** Water's latent heat of melting, kJ/kg (the component model's). */
export const LF_KJ = COMPONENTS.water.melting!.latentHeat!.value / 1000;
/** Water's specific heat, J/(kg·K) (the component model's). */
export const CW = COMPONENTS.water.phases.liquid!.specificHeat!.value;

/** The highest temperature the sample had during a step, K (water that boiled away keeps its last one). */
export const hottest = (s: Step): number => Math.max(sampleTemp(s.result.initial), ...s.result.samples.map(sampleTemp));
/** Seconds (from the step start) when ice first appeared, and the temperature then. */
export function firstIce(s: Step): { at: number; T: number } | undefined {
  const x = s.result.samples.find((st) => (sampleOf(st).state.solidFraction ?? 0) > 0);
  return x ? { at: x.time - s.result.initial.time, T: sampleTemp(x) } : undefined;
}
/**
 * When the sample first came down to a temperature `T` (K) — its freezing point — s from the step start: between the
 * two samples around it, by its temperature (a small amount does it all within one sample). Undefined — never.
 */
export function cooledTo(s: Step, T: number): number | undefined {
  const states = [s.result.initial, ...s.result.samples];
  const i = states.findIndex((st) => sampleTemp(st) <= T + 1e-6 || (sampleOf(st).state.solidFraction ?? 0) > 0);
  if (i < 0) return undefined;
  const at = (st: SystemState) => st.time - s.result.initial.time;
  if (i === 0) return 0;
  const [a, b] = [states[i - 1]!, states[i]!];
  const [Ta, Tb] = [sampleTemp(a), sampleTemp(b)];
  const k = Ta > Tb ? Math.min(1, Math.max(0, (Ta - T) / (Ta - Tb))) : 1;
  return at(a) + k * (at(b) - at(a));
}
/** How long the solid fraction was between 0 and 1 (a melting or freezing plateau), s. */
export function plateau(s: Step): number {
  const samples = s.result.samples;
  let t = 0;
  for (let i = 1; i < samples.length; i++) {
    const f = sampleOf(samples[i]!).state.solidFraction ?? 0;
    if (f > 0 && f < 1) t += samples[i]!.time - samples[i - 1]!.time;
  }
  return t;
}
/** Mean current over a step, A, and the charge it carried, C. */
export function current(s: Step): { amps: number; charge: number; time: number } {
  const a = Object.values(s.result.initial.entities).find(isSupply);
  const b = Object.values(s.result.final.entities).find(isSupply);
  if (!a || !b) return { amps: 0, charge: 0, time: 0 };
  const charge = b.state.charge - a.state.charge;
  const time = s.result.final.time - s.result.initial.time;
  return { amps: time > 0 ? charge / time : 0, charge, time };
}
/** a / b, to two figures. */
export const ratio = (a: number, b: number, l: Locale) => sig(a / Math.max(b, 1e-12), 2, l);

/** The temperature right after something was poured in: what the heat balance gives (from the log), or the step's start. */
export function mixedAt(s: Step): number {
  for (const e of s.result.log) if (e.ok) for (const r of e.trace) if (r.kind === 'formula' && r.formula === 'thermal.equilibrium-temperature') return r.output;
  return sampleTemp(s.result.initial);
}
/** Heat the calorimeter (the vessel and its lid) gave off during the step, J (negative — it took heat). */
export function cupHeatGiven(s: Step): number {
  const e = (st: SystemState) => Object.values(st.entities).filter((x) => isThermalBody(x) && (x.id === LAB_VESSEL_ID || x.id === `${LAB_VESSEL_ID}.lid`)).reduce((a, x) => a + bodyEnergy(x as never), 0);
  return e(s.result.initial) - e(s.result.final);
}
/** The block put into the liquid in this step: substance, mass and the temperature it went in at. */
export function blockOf(s: Step): { substance: string; mass: number; temperature: number } | undefined {
  const last = Object.values(s.result.final.entities).find((e) => isThermalBody(e) && e.id.startsWith('sample+'));
  if (!last || !isThermalBody(last) || !last.params.substance) return undefined;
  const first = [s.result.initial, ...s.result.samples].map((x) => x.entities[last.id]).find((e) => e && isThermalBody(e));
  return first && isThermalBody(first) ? { substance: last.params.substance, mass: last.params.mass, temperature: first.state.temperature } : undefined;
}
/** The same setup "in the mind" with another block: the common temperature it would come to, K. */
export function settleWith(p: LabParams, block: { substance: string; mass: number; temperature: number }, simulation: Simulation): number {
  const s = createExperimentSession<LabCommand>({ initial: labSetup(p).state, simulation, commands: createCommandRegistry<LabCommand>(LAB_COMMANDS as never), sampleEvery: seconds(60) });
  s.apply({ type: 'thermal.add', into: 'sample', substance: block.substance, mass: kilograms(block.mass), temperature: block.temperature as never });
  s.advance(3600, (x) => labGoalReached(p, x));
  return sampleTemp(s.state);
}

/** Ice's density, kg/m³ (the component model's). */
export const ICE = COMPONENTS.water.phases.solid!.density!.value;
/** Densities of the metals a guess can be about, kg/m³ (from the component models). */
export const METALS = { aluminium: COMPONENTS.aluminium, iron: COMPONENTS.iron, copper: COMPONENTS.copper, brass: COMPONENTS.brass } as const;
