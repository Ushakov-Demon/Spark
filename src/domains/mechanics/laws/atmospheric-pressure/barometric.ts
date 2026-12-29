import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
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

export default defineFormula({
  id: 'mechanics.barometric',
  law: 'atmospheric-pressure',
  title: msg('formula-mechanics-barometric'),
  latex: 'p = p_0 \\left(\\dfrac{T_0}{T_0 + L h}\\right)^{k}',
  plain: 'p = p₀·[T₀ / (T₀ + L·h)]^k',
  argSymbols: ['h'],
  resultSymbol: 'p',
  variables: {
    'h': { name: msg('formula-mechanics-barometric-h-name'), unit: 'm' },
    'p': { name: msg('formula-mechanics-barometric-p-name'), unit: 'Pa' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-barometric-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-barometric-explanation-novice'),
    school: msg('formula-mechanics-barometric-explanation-school'),
  },
  compute: barometricPressure,
  examples: [{ args: [2000], expected: 79495.201246744, note: '2 km above the sea' }],
  textSource: 'spark',
  reviewed: false,
});
