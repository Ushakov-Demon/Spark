import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_MEASURING } from '../../curriculum.js';

/**
 * Pure formulas of photometry: illuminance as flux over area, the luminous intensity of a lamp that shines alike in
 * all directions, and the illuminance it gives at a distance (the inverse square and Lambert's cosine). Plain numbers
 * in SI units: lumens, candelas, lux, metres, radians.
 */

/** Illuminance: the luminous flux falling on a surface over its area, E = Φ / S (1 lx = 1 lm/m²). */
export const illuminance = (flux: number, area: number): number => flux / area;

export default defineFormula({
  id: 'optics.illuminance',
  law: 'illuminance',
  title: msg('formula-optics-illuminance'),
  latex: 'E = \\dfrac{\\Phi}{S}',
  plain: 'E = Φ / S',
  argSymbols: ['Φ', 'S'],
  resultSymbol: 'E',
  variables: {
    E: { name: msg('formula-optics-illuminance-e-name'), unit: 'lx' },
    Φ: { name: msg('formula-optics-illuminance-phi-name'), unit: 'lm' },
    S: { name: msg('formula-optics-illuminance-s-name'), unit: 'm²' },
  },
  curriculum: UA_MEASURING,
  explanation: {
    novice: msg('formula-optics-illuminance-explanation-novice'),
    school: msg('formula-optics-illuminance-explanation-school'),
  },
  compute: illuminance,
  examples: [{ args: [800, 0.5], expected: 1600, note: 'a 800 lm lamp’s whole light on half a square metre' }],
  textSource: 'spark',
  reviewed: false,
});
