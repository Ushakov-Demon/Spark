import { NUMBER_LOCALE, type Locale } from '../knowledge/i18n.js';
import { t } from '../knowledge/messages.js';
import { imperialSize, scaleOf, type TemperatureScale, type UnitSystem } from './control-units.js';

/**
 * The units things are shown in — the reader's settings (the system and the temperature scale), for the whole lab in
 * one place. The engine computes in SI; only what is shown is turned into these units: an instrument's reading, a
 * temperature on the page. The board stays in SI (as the school programme has it): it is drawn inside `inSI`.
 * The core knows no page: the page tells it the settings (`setDisplayUnits`); tests run in the defaults (metric, °C).
 */
export interface DisplayUnits {
  readonly system: UnitSystem;
  readonly scale: TemperatureScale;
}

let current: DisplayUnits = { system: 'metric', scale: 'auto' };
let si = 0;

/** The reader's settings, as the page has them. */
export function setDisplayUnits(u: DisplayUnits): void {
  current = u;
}

/** The units to show in now: the reader's, or metric and °C inside `inSI` (the board). */
export function displayUnits(): DisplayUnits {
  return si > 0 ? { system: 'metric', scale: 'degC' } : current;
}

/** Something worked out in SI whatever the settings: the board with its formulas. */
export function inSI<T>(f: () => T): T {
  si++;
  try {
    return f();
  } finally {
    si--;
  }
}

/** The temperature scale things are shown in now. */
export const shownScale = (): 'degC' | 'K' | 'degF' => scaleOf(displayUnits().system, displayUnits().scale);

/** A temperature in degrees Celsius, in the scale shown (a number, no unit). */
export function fromCelsius(celsius: number): number {
  const s = shownScale();
  return s === 'K' ? celsius + 273.15 : s === 'degF' ? (celsius * 9) / 5 + 32 : celsius;
}

/** A temperature difference (or a division) in kelvin / degrees Celsius, in the scale shown. */
export const degreesShown = (delta: number): number => (shownScale() === 'degF' ? (delta * 9) / 5 : delta);

/** The shown scale's symbol: °C, K, °F. */
export const scaleSymbol = (locale: Locale): string => t(locale, `unit-sym-${shownScale()}`);

/**
 * A temperature given in degrees Celsius, as shown: «20 °C», «68 °F», «293 K» — to `digits` after the point
 * (by default as many as the number has, up to one).
 */
export function temperatureText(celsius: number, locale: Locale, digits?: number): string {
  const v = fromCelsius(celsius);
  const d = digits ?? (Math.abs(v - Math.round(v)) < 0.05 ? 0 : 1);
  return `${new Intl.NumberFormat(NUMBER_LOCALE[locale], { minimumFractionDigits: d, maximumFractionDigits: d }).format(v).replace('-', '−')} ${scaleSymbol(locale)}`;
}

/** Metric units a text may have a number in, by family, each with its size in SI (kg, m, m³, m², m/s). */
const METRIC_IN_TEXT = {
  mass: [['mg', 1e-6], ['g', 1e-3], ['kg', 1], ['t', 1000]],
  length: [['mm', 1e-3], ['cm', 1e-2], ['m', 1], ['km', 1000]],
  volume: [['mL', 1e-6], ['cm3', 1e-6], ['L', 1e-3], ['m3', 1]],
  area: [['cm2', 1e-4], ['m2', 1]],
  speed: [['km-per-h', 1 / 3.6]],
} as const;
type TextFamily = keyof typeof METRIC_IN_TEXT;

/** The imperial / US unit a value of the family is written in: the largest that keeps it at one or more (ounces under a pound…). */
function imperialFor(family: TextFamily, si: number): readonly [string, number] {
  const ladder: Record<TextFamily, readonly (readonly [string, number])[]> = {
    mass: [['oz', imperialSize('oz')], ['lb', imperialSize('lb')]],
    length: [['in', imperialSize('in')], ['ft', imperialSize('ft')], ['mi', imperialSize('mi')]],
    volume: [['floz-us', imperialSize('floz-us')], ['gal-us', imperialSize('gal-us')]],
    area: [['in2', imperialSize('in') ** 2], ['ft2', imperialSize('ft') ** 2]],
    speed: [['mph', imperialSize('mph')]],
  };
  const units = ladder[family];
  return [...units].reverse().find(([, size]) => Math.abs(si) >= size) ?? units[0]!;
}

/** Per language: the pattern of «number + metric unit» in a text, and what each symbol stands for. */
const textPatterns = new Map<Locale, { readonly re: RegExp; readonly bySymbol: ReadonlyMap<string, readonly [TextFamily | 'temperature', number]> }>();

function textPattern(locale: Locale) {
  const known = textPatterns.get(locale);
  if (known) return known;
  const bySymbol = new Map<string, readonly [TextFamily | 'temperature', number]>();
  for (const [family, units] of Object.entries(METRIC_IN_TEXT) as [TextFamily, readonly (readonly [string, number])[]][]) for (const [id, size] of units) bySymbol.set(t(locale, `unit-sym-${id}`), [family, size]);
  bySymbol.set(t(locale, 'unit-sym-degC'), ['temperature', 1]);
  if (locale === 'en') bySymbol.set('ml', ['volume', 1e-6]);
  const symbols = [...bySymbol.keys()].sort((a, b) => b.length - a.length).map((s) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'));
  // The language's own marks: groups by a space and a decimal comma in Ukrainian (1 657,5), the other way in English.
  const { group, decimal } = marksOf(locale);
  const g = group === ',' ? ',' : '[ \u00a0\u202f]';
  const d = decimal === ',' ? ',' : '\.';
  const num = String.raw`\d{1,3}(?:${g}\d{3})+(?:${d}\d+)?|\d+(?:${d}\d+)?`;
  const re = new RegExp(String.raw`(?<![\p{L}\d.,])(?:([−-]?(?:${num}))(\s?[…–—-]\s?))?([−-]?(?:${num}))([ \u00a0\u202f]?)(${symbols.join('|')})(?![\p{L}\d²³/])(?=(\.?))`, 'gu');
  const made = { re, bySymbol };
  textPatterns.set(locale, made);
  return made;
}

/** A number as a text writes it, read: «1 657,5» / «1,657.5», «−18». */
function readNumber(s: string, locale: Locale): number {
  const { group, decimal } = marksOf(locale);
  const plain = (group === ',' ? s.replace(/,/g, '') : s.replace(/[ \u00a0\u202f]/g, '')).replace(decimal, '.');
  return Number(plain.replace('−', '-'));
}

/** How many significant digits a written number has (the zeros at the end of a whole number count): at least two, at most four. */
function digitsOf(s: string): number {
  const d = s.replace(/[^\d]/g, '').replace(/^0+/, '');
  return Math.min(4, Math.max(2, d.length));
}

/** Decimals a written number has: «47,2» → 1. */
const decimalsOf = (s: string, locale: Locale): number => s.split(marksOf(locale).decimal)[1]?.length ?? 0;

/** The language's group and decimal marks, as its numbers are written. */
function marksOf(locale: Locale): { readonly group: string; readonly decimal: string } {
  const parts = new Intl.NumberFormat(NUMBER_LOCALE[locale]).formatToParts(12345.5);
  return { group: parts.find((p) => p.type === 'group')?.value ?? ' ', decimal: parts.find((p) => p.type === 'decimal')?.value ?? '.' };
}

/**
 * A text with its numbers in the reader's units: «31,9 г» → «1,13 oz», «20 °C» → «68 °F», «2–3 см» → «0,79–1,2 in» —
 * for the texts that have numbers written into them (answers, the Professor's words, the protocol, the scene's labels).
 * As precise as the number was written. Nothing changes in metric and °C, nor inside `inSI`; a converted text stays as
 * it is (the units it has now are not metric). Densities and speeds per second (кг/м³, м/с) stay as they are.
 */
export function inShownUnits(text: string, locale: Locale): string {
  const { system } = displayUnits();
  const scale = shownScale();
  if (system !== 'imperial' && scale === 'degC') return text;
  if (!/\d/.test(text)) return text;
  const { re, bySymbol } = textPattern(locale);
  const fmt = (v: number, opts: Intl.NumberFormatOptions) => {
    const s = new Intl.NumberFormat(NUMBER_LOCALE[locale], opts).format(v);
    // (A negative that rounds to zero is just zero: «0 °F», not «−0 °F».)
    return /^-[0.,]*$/.test(s) ? s.slice(1) : s.replace('-', '−');
  };
  return text.replace(re, (whole, from: string | undefined, dash: string | undefined, value: string, gap: string, symbol: string, next: string) => {
    // (A symbol ending in a stop before the sentence's own: one stop, not two.)
    const sym = (id: string) => { const x = t(locale, `unit-sym-${id}`); return next && x.endsWith('.') ? x.slice(0, -1) : x; };
    const [family, size] = bySymbol.get(symbol)!;
    if (family === 'temperature') {
      if (scale === 'degC') return whole;
      const one = (s: string) => fmt(fromCelsius(readNumber(s, locale)), { minimumFractionDigits: decimalsOf(s, locale), maximumFractionDigits: decimalsOf(s, locale) });
      return `${from !== undefined ? one(from) + dash : ''}${one(value)}${gap || '\u00a0'}${scaleSymbol(locale)}`;
    }
    if (system !== 'imperial') return whole;
    const [id, to] = imperialFor(family, readNumber(value, locale) * size);
    const one = (s: string) => fmt((readNumber(s, locale) * size) / to, { maximumSignificantDigits: digitsOf(s) });
    return `${from !== undefined ? one(from) + dash : ''}${one(value)}${gap || '\u00a0'}${sym(id)}`;
  });
}
