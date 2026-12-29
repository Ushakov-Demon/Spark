import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';

/** NOAA's equation of time, minutes: how far the true Sun runs ahead of the mean one, from the fraction of the year γ. */
export const equationOfTime = (gamma: number): number =>
  229.18 * (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma) - 0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma));

export default defineFormula({
  id: 'mechanics.equation-of-time',
  law: 'sun-and-time',
  title: msg('formula-mechanics-equation-of-time'),
  latex: 'E = 229{,}18\\,(0{,}000075 + 0{,}001868\\cos\\gamma - 0{,}032077\\sin\\gamma - 0{,}014615\\cos 2\\gamma - 0{,}040849\\sin 2\\gamma)',
  plain: 'E = 229.18·(0.000075 + 0.001868 cos γ − 0.032077 sin γ − 0.014615 cos 2γ − 0.040849 sin 2γ)',
  argSymbols: ['γ'],
  resultSymbol: 'E',
  variables: {
    'γ': { name: msg('formula-mechanics-equation-of-time-gamma-name'), unit: 'rad' },
    'E': { name: msg('formula-mechanics-equation-of-time-e-name'), unit: 'min' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-equation-of-time-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-equation-of-time-explanation-novice'),
    school: msg('formula-mechanics-equation-of-time-explanation-school'),
  },
  compute: equationOfTime,
  examples: [{ args: [1.35], expected: -8.034867462785632, note: 'about 20 March' }],
  textSource: 'spark',
  reviewed: false,
});
