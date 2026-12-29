import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** The luminous intensity of a lamp shining alike in all directions: its flux over the full sphere's 4π sr, I = Φ / 4π. */
export const isotropicIntensity = (flux: number): number => flux / (4 * Math.PI);

export default defineFormula({
  id: 'optics.isotropic-intensity',
  law: 'luminous-intensity',
  title: msg('formula-optics-isotropic-intensity'),
  latex: 'I = \\dfrac{\\Phi}{4\\pi}',
  plain: 'I = Φ / 4π',
  argSymbols: ['Φ'],
  resultSymbol: 'I',
  variables: {
    I: { name: msg('formula-optics-isotropic-intensity-i-name'), unit: 'cd' },
    Φ: { name: msg('formula-optics-isotropic-intensity-phi-name'), unit: 'lm' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-optics-isotropic-intensity-beyond-curriculum'),
  explanation: {
    novice: msg('formula-optics-isotropic-intensity-explanation-novice'),
    school: msg('formula-optics-isotropic-intensity-explanation-school'),
  },
  compute: isotropicIntensity,
  examples: [{ args: [800], expected: 63.66197723675813, note: 'a lamp «like 60 W»' }],
  textSource: 'spark',
  reviewed: false,
});
