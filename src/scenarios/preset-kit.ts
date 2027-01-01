import { COMPONENTS } from '../components/index.js';
import { SUBSTANCES } from '../substances/catalog.js';
import { sig } from '../explain/format.js';
import type { Locale, LocalizedText } from '../knowledge/i18n.js';
import { localized, msg, t } from '../knowledge/messages.js';
import type { Choice, Preset, PresetValues, PresetVary } from './presets.js';
import { VESSELS } from '../equipment/vessels.js';
import { temperatureText } from './display-units.js';

/**
 * What the ready-made experiments are written with, wherever they live: a choice, the lab's usual room and beaker
 * (a bench experiment keeps the vessel's parameters though it does not use them), the programmes' topic names.
 */
/** A choice: its id and its text (a message; the two languages' strings while a file still has them). */
export const ch = (id: string, label: LocalizedText | string, en = ''): Choice => ({ id, label: typeof label === 'string' ? { uk: label, en } : label });
export const room = { roomTemp: 20, lid: false } as const;
export const beaker = { vessel: 'beaker', size: 0.25, material: 'glass', liters: 0.2 } as const;
/** A text in every language from one function. */
export const both = (f: (l: Locale) => string): LocalizedText => localized(f);
/** The values a preset starts with. */
export const defaultValues = (p: Preset, locale: Locale = 'uk'): PresetValues => Object.fromEntries((p.vary?.controls ?? []).map((c) => [c.id, c.kind === 'place' && locale === 'en' ? c.en : c.value]));
/** Define a preset whose setup depends on values: it is built with the defaults, and keeps how to rebuild it. */
export const varied = (base: Omit<Preset, 'params' | 'question'> & Partial<Preset>, vary: PresetVary): Preset => {
  const p = { ...base, vary } as Preset;
  return { ...p, ...vary.build(defaultValues(p)) };
};
/** The defaults where the height and the clock matter: Kyiv (179 m — Вікіпедія), New York (10 m — GeoNames). */
export const PLACE_KYIV = 'Київ|50.4500|30.5233|179|Europe/Kyiv';
export const PLACE_NEW_YORK = 'New York|40.7143|-74.0060|10|America/New_York';

export const INTRO: LocalizedText = msg('preset-kit-intro');
export const MOTION: LocalizedText = msg('preset-kit-motion');
export const INTERACTION: LocalizedText = msg('preset-kit-interaction');
export const PRESSURE: LocalizedText = msg('preset-kit-pressure');
export const WORK: LocalizedText = msg('preset-kit-work');
export const MEDIA: LocalizedText = msg('preset-kit-media');
export const MAGNETIC: LocalizedText = msg('preset-kit-magnetic');
export const ELECTRIC: LocalizedText = msg('preset-kit-electric');
export const THERMAL: LocalizedText = msg('preset-thermal');
export const SOLUTIONS: LocalizedText = msg('preset-solutions');
/** The experiments for everyone, beyond a grade. */
export const FUN: LocalizedText = msg('preset-fun');

/** The lab's electric hotplate at full power, W. */
export const hotplate = { id: 'electric-hotplate', rating: 2000, knob: 1 } as const;
/** The bench power supply, its knob turned this far (0–1). */
export const supply = (knob: number) => ({ id: 'bench-supply', knob }) as const;
/** A steel pot with a litre of water. */
export const pot = { vessel: 'pot', size: 2, material: 'steel', liters: 1 } as const;
/** Metals for the specific-heat lab work: what a school set of calorimeter cylinders has. */
export const METALS_FOR_HEAT: readonly Choice[] = (['aluminium', 'copper', 'iron', 'brass', 'steel'] as const).map((id) => ({ id, label: SUBSTANCES[id].name }));
/** "у 3 рази", "у 2,4 раза", "у 5 разів" — "3 times". */
export const times = (x: number, l: Locale): string => t(l, 'count-times', { v: sig(x, 2, l), k: Number(sig(x, 2, 'en').replace(/,/g, '')) });
/** Every solid body on the shelf (what a density table lists), by density: the choices of «what is it made of?». */
export const DENSITY_TABLE: readonly Choice[] = Object.values(SUBSTANCES)
  .filter((s) => s.category === 'solid.metal' || s.category === 'solid.material')
  .sort((a, b) => a.liquid.density.value - b.liquid.density.value)
  .map((s) => ({ id: s.id, label: s.name }));
/** Water's density, kg/m³ (the component model's). */
export const WATER = COMPONENTS.water.phases.liquid!.density!.value;

/**
 * The steps of a run in an answer's text, each on a line of its own, and what follows them on a new line too:
 * `steps.map(stepLine).join(';') + STEPS_END`. (A punctuation mark after the list stays on its last line — `answerLines`.)
 */
export const stepLine = (step: string): string => `\n${step}`;
export const STEPS_END = '\n';
/** An answer's text in lines: trimmed, and a line that starts with a punctuation mark gives it back to the line before. */
export const answerLines = (text: string): readonly string[] =>
  text
    .replace(/\n\s*([.,:;)])[ \t]*/g, '$1\n')
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean);

/**
 * How full a vessel is filled at most when it is chosen for a volume: four fifths (as the lab's own: 0,2 л in a
 * 0,25 л beaker, 1 л in a 2 л pot leaves room to boil and stir). A convention of this lab, not a measured number.
 */
export const FILL_AT_MOST = 0.8;

/**
 * The vessel for a volume of the reader's choosing: the same kind and material, the smallest of its catalogue sizes
 * that holds the volume (filled to `FILL_AT_MOST`), or — past the largest — one made to that size (the engine takes
 * any). The instrument is chosen for the quantity, not the quantity for the instrument.
 */
export function vesselFor<V extends { readonly vessel: keyof typeof VESSELS; readonly size: number; readonly material: string }>(base: V, liters: number): V & { readonly size: number; readonly liters: number } {
  const need = liters / FILL_AT_MOST;
  const size = VESSELS[base.vessel].spec.sizes.find((s) => s >= need) ?? need;
  return { ...base, size, liters };
}

/** Is the vessel for this volume one made to size (past the catalogue's largest) — a larger setup altogether? */
export const madeToSize = (base: { readonly vessel: keyof typeof VESSELS }, liters: number): boolean => !VESSELS[base.vessel].spec.sizes.some((s) => s >= liters / FILL_AT_MOST);

/**
 * The flame for a sample in a test tube or a crucible: the spirit lamp for what the lab's own vessels hold, the Bunsen
 * burner for a larger vessel (kilograms of tin are not melted over a spirit lamp — it would never get there).
 */
export const flameFor = (base: { readonly vessel: keyof typeof VESSELS }, liters: number) =>
  madeToSize(base, liters) ? ({ id: 'bunsen-burner', rating: 1500, knob: 1 } as const) : ({ id: 'spirit-lamp', rating: 100, knob: 1 } as const);

/** A volume for a card's text: «250 мл», «1,5 л». */
export const litresText = (liters: number) => (l: Locale): string => (liters < 1 ? `${sig(liters * 1000, 3, l)} ${t(l, 'unit-sym-mL')}` : `${sig(liters, 3, l)} ${t(l, 'unit-sym-L')}`);
/** A mass for a card's text: «20 г», «1,5 кг». */
export const massText = (grams: number) => (l: Locale): string => (grams < 1000 ? `${sig(grams, 3, l)} ${t(l, 'unit-sym-g')}` : `${sig(grams / 1000, 3, l)} ${t(l, 'unit-sym-kg')}`);
/** A time for a card's text, from minutes: «40 с», «10 хв», «2,5 год». */
export const minutesText = (min: number) => (l: Locale): string =>
  min < 1 ? `${sig(min * 60, 3, l)} ${t(l, 'unit-sym-s')}` : min < 60 ? `${sig(min, 3, l)} ${t(l, 'unit-sym-min')}` : `${sig(min / 60, 3, l)} ${t(l, 'unit-sym-h')}`;
/** A temperature in °C for a card's text: «20 °C», «−18 °C». */
export const celsiusText = (c: number) => (l: Locale): string => temperatureText(c, l);
