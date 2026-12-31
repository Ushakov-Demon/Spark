import { describe, expect, it } from 'vitest';
import { controlUnits, fromShown, toShown, UNIT_IDS } from '../../src/scenarios/control-units.js';
import { getSource } from '../../src/knowledge/sources.js';
import { readFileSync } from 'node:fs';

const unit = (own: string, system: 'metric' | 'imperial', id: string) => {
  const u = controlUnits(own, system).find((x) => x.id === id);
  if (!u) throw new Error(`${id} for ${own}`);
  return u;
};

describe('the units a condition may be put in (one place for the whole lab)', () => {
  it('temperatures: 68 °F and 293.15 K are 20 °C; 20 °C is shown as 68 °F', () => {
    expect(fromShown(68, unit('degC', 'imperial', 'degF'))).toBeCloseTo(20, 12);
    expect(fromShown(293.15, controlUnits('degC', 'metric', 'K')[0]!)).toBeCloseTo(20, 12);
    expect(toShown(20, unit('degC', 'imperial', 'degF'))).toBeCloseTo(68, 12);
  });

  it('a condition kept in grams: 1 lb = 453.59237 g, 1 oz = 28.349523125 g, 1 st = 14 lb', () => {
    expect(fromShown(1, unit('g', 'imperial', 'lb'))).toBeCloseTo(453.59237, 9);
    expect(fromShown(1, unit('g', 'imperial', 'oz'))).toBeCloseTo(28.349523125, 9);
    expect(fromShown(1, unit('g', 'imperial', 'st'))).toBeCloseTo(14 * 453.59237, 9);
  });

  it('lengths, volumes, speeds, power against the condition’s own unit', () => {
    expect(fromShown(1, unit('m', 'imperial', 'ft'))).toBeCloseTo(0.3048, 12);
    expect(fromShown(1, unit('cm', 'imperial', 'in'))).toBeCloseTo(2.54, 12);
    expect(fromShown(1, unit('mL', 'imperial', 'gal-us'))).toBeCloseTo(3785.411784, 9);
    expect(fromShown(60, unit('m-per-s', 'imperial', 'mph'))).toBeCloseTo(26.8224, 9);
    expect(fromShown(1, unit('W', 'imperial', 'hp'))).toBeCloseTo(745.69987158227022, 9);
  });

  it('each system offers only its own units (and those of both, as time); a temperature — its scale alone', () => {
    expect(controlUnits('kg', 'metric').map((u) => u.id)).toEqual(['mg', 'g', 'kg', 't']);
    expect(controlUnits('kg', 'imperial').map((u) => u.id)).toEqual(['oz', 'lb', 'st']);
    // A temperature: only the scale — the system's own, or one set apart.
    expect(controlUnits('degC', 'imperial').map((u) => u.id)).toEqual(['degF']);
    expect(controlUnits('degC', 'metric').map((u) => u.id)).toEqual(['degC']);
    expect(controlUnits('degC', 'imperial', 'degC').map((u) => u.id)).toEqual(['degC']);
    expect(controlUnits('degC', 'metric', 'K').map((u) => u.id)).toEqual(['K']);
    expect(controlUnits('s', 'imperial').map((u) => u.id)).toEqual(['s', 'min', 'h', 'day']);
    expect(controlUnits('deg', 'metric')).toEqual([]);
    expect(controlUnits('', 'imperial')).toEqual([]);
  });

  it('every imperial unit names a source that exists', () => {
    const text = readFileSync(new URL('../../src/scenarios/control-units.ts', import.meta.url), 'utf8');
    const ids = [...text.matchAll(/source: '([^']+)'/g)].map((m) => m[1]!);
    expect(ids.length).toBeGreaterThan(10);
    expect(ids.filter((id) => !getSource(id))).toEqual([]);
    expect(new Set(UNIT_IDS).size).toBe(UNIT_IDS.length);
  });
});
