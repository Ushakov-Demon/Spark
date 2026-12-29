import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** The luminous flux of a lamp: its luminous efficacy times the electric power it takes, Φ = η · P. */
export const luminousFlux = (efficacy: number, power: number): number => efficacy * power;

export default defineFormula({
  id: 'optics.luminous-flux',
  law: 'luminous-efficacy',
  title: msg('formula-optics-luminous-flux'),
  latex: '\\Phi = \\eta \\cdot P',
  plain: 'Φ = η · P',
  argSymbols: ['η', 'P'],
  resultSymbol: 'Φ',
  variables: {
    Φ: { name: msg('formula-optics-luminous-flux-phi-name'), unit: 'lm' },
    η: { name: msg('formula-optics-luminous-flux-eta-name'), unit: 'lm/W' },
    P: { name: msg('formula-optics-luminous-flux-p-name'), unit: 'W' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-optics-luminous-flux-beyond-curriculum'),
  explanation: {
    novice: msg('formula-optics-luminous-flux-explanation-novice'),
    school: msg('formula-optics-luminous-flux-explanation-school'),
  },
  compute: luminousFlux,
  examples: [{ args: [102, 8], expected: 816, note: 'an 8 W LED lamp' }],
  textSource: 'spark',
  reviewed: false,
});
