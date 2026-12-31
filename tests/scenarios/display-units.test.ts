import { afterEach, describe, expect, it } from 'vitest';
import { formatMeasured } from '../../src/scenarios/measuring.js';
import { inSI, inShownUnits, setDisplayUnits, temperatureText } from '../../src/scenarios/display-units.js';

/** What is shown follows the reader's settings; the board (inside `inSI`) stays in SI. */
describe('display units', () => {
  afterEach(() => setDisplayUnits({ system: 'metric', scale: 'auto' }));

  it('metric and °C by default', () => {
    expect(temperatureText(20, 'en')).toBe('20 °C');
    expect(formatMeasured('temperature', 293.15, 0.1, 'en')).toBe('20.0 °C');
  });

  it('a temperature in the scale chosen, to its division', () => {
    setDisplayUnits({ system: 'imperial', scale: 'auto' });
    expect(temperatureText(20, 'en')).toBe('68 °F');
    expect(formatMeasured('temperature', 373.15, 1, 'en')).toBe('212 °F');
    setDisplayUnits({ system: 'metric', scale: 'K' });
    expect(temperatureText(-273.15, 'en')).toBe('0 K');
    setDisplayUnits({ system: 'metric', scale: 'degF' });
    expect(temperatureText(-40, 'uk')).toBe('−40 °F');
  });

  it('imperial readings in ounces, inches, fluid ounces', () => {
    setDisplayUnits({ system: 'imperial', scale: 'auto' });
    expect(formatMeasured('mass', 0.1, 0.0001, 'en')).toBe('3.527 oz');
    expect(formatMeasured('length', 0.3048 * 3, 0.001, 'en')).toMatch(/^3\.00+ ft$/);
    expect(formatMeasured('volume', 29.5735295625e-6 * 2, 1e-6, 'en')).toMatch(/^2\.0+ US fl oz$/);
  });

  it('the board stays in SI whatever the settings', () => {
    setDisplayUnits({ system: 'imperial', scale: 'degF' });
    expect(inSI(() => temperatureText(20, 'en'))).toBe('20 °C');
    expect(inSI(() => formatMeasured('mass', 0.1, 0.0001, 'en'))).not.toMatch(/oz/);
    expect(temperatureText(20, 'en')).toBe('68 °F');
  });

  it('numbers written into texts, in the units chosen', () => {
    expect(inShownUnits('Розчинилося 31,9 г при 20 °C', 'uk')).toBe('Розчинилося 31,9 г при 20 °C');
    setDisplayUnits({ system: 'imperial', scale: 'auto' });
    expect(inShownUnits('Розчинилося 31,9 г, а 18,1 г лежить на дні: при 20 °C 100 г води', 'uk')).toBe('Розчинилося 1,13 унц., а 0,638 унц. лежить на дні: при 68 °F 3,53 унц. води');
    expect(inShownUnits('Рівновага — 47,2 °C!', 'uk')).toBe('Рівновага — 117,0 °F!');
    expect(inShownUnits('a 2–3 cm stone, 1,657 g, −18 °C, 100 mL', 'en')).toBe('a 0.79–1.2 in stone, 3.653 lb, 0 °F, 3.38 US fl oz');
    expect(inShownUnits('густина 1 000 кг/м³, швидкість 3 м/с, 5 хв', 'uk')).toBe('густина 1 000 кг/м³, швидкість 3 м/с, 5 хв');
    expect(inShownUnits('розчиняє ≈ 62 г.', 'uk')).toBe('розчиняє ≈ 2,2 унц.');
    const once = inShownUnits('m = 400 г', 'uk');
    expect(inShownUnits(once, 'uk')).toBe(once);
    expect(inSI(() => inShownUnits('400 г', 'uk'))).toBe('400 г');
    setDisplayUnits({ system: 'metric', scale: 'K' });
    expect(inShownUnits('400 г при 20 °C', 'uk')).toBe('400 г при 293 К');
  });
});
