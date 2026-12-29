import { STANDARD_ATMOSPHERE, STANDARD_ATMOSPHERE_LAYER } from '../../constants.js';

/**
 * The air's pressure at a height above the sea, Pa — the barometric formula of the U.S. Standard Atmosphere's lowest
 * layer: p = p₀·[T₀ / (T₀ + L·h)]^k. The air above presses less the higher one climbs, and colder air thins slower.
 * A day of average weather: on a real day the pressure shifts by the weather, its differences with height hardly.
 */
export const barometricPressure = (height: number): number => {
  const { temperature: T0, lapse: L, exponent: k } = STANDARD_ATMOSPHERE_LAYER;
  return STANDARD_ATMOSPHERE.value * (T0.value / (T0.value + L.value * height)) ** k.value;
};
