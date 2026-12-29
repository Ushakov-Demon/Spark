import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** The illuminance from a point source of intensity I at distance r, the light falling at α to the surface's normal: E = I · cos α / r². */
export const pointIlluminance = (intensity: number, r: number, alpha: number): number => (intensity * Math.cos(alpha)) / (r * r);

export default defineFormula({
  id: 'optics.point-illuminance',
  law: 'inverse-square-light',
  title: msg('formula-optics-point-illuminance'),
  latex: 'E = \\dfrac{I \\cos\\alpha}{r^2}',
  plain: 'E = I · cos α / r²',
  argSymbols: ['I', 'r', 'α'],
  resultSymbol: 'E',
  variables: {
    E: { name: msg('formula-optics-point-illuminance-e-name'), unit: 'lx' },
    I: { name: msg('formula-optics-point-illuminance-i-name'), unit: 'cd' },
    r: { name: msg('formula-optics-point-illuminance-r-name'), unit: 'm' },
    α: { name: msg('formula-optics-point-illuminance-alpha-name'), unit: 'rad' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-optics-point-illuminance-beyond-curriculum'),
  explanation: {
    novice: msg('formula-optics-point-illuminance-explanation-novice'),
    school: msg('formula-optics-point-illuminance-explanation-school'),
  },
  compute: pointIlluminance,
  examples: [
    { args: [63.66197723675813, 0.3, 0], expected: 707.355302630646, note: 'that lamp 30 cm above the sensor' },
    { args: [63.66197723675813, 0.3, 1.0471975511965976], expected: 353.67765131532303, note: 'the sensor tilted by 60°' },
  ],
  textSource: 'spark',
  reviewed: false,
});
