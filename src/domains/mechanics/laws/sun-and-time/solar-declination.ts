import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';

/** NOAA's declination of the Sun, degrees: how far north of the celestial equator it stands, from the fraction of the year γ. */
export const solarDeclination = (gamma: number): number =>
  (0.006918 - 0.399912 * Math.cos(gamma) + 0.070257 * Math.sin(gamma) - 0.006758 * Math.cos(2 * gamma) + 0.000907 * Math.sin(2 * gamma) - 0.002697 * Math.cos(3 * gamma) + 0.00148 * Math.sin(3 * gamma)) * (180 / Math.PI);

export default defineFormula({
  id: 'mechanics.solar-declination',
  law: 'sun-and-time',
  title: msg('formula-mechanics-solar-declination'),
  latex: '\\delta = 0{,}006918 - 0{,}399912\\cos\\gamma + 0{,}070257\\sin\\gamma - \\ldots',
  plain: 'δ = 0.006918 − 0.399912 cos γ + 0.070257 sin γ − 0.006758 cos 2γ + 0.000907 sin 2γ − 0.002697 cos 3γ + 0.00148 sin 3γ (rad)',
  argSymbols: ['γ'],
  resultSymbol: 'δ',
  variables: {
    'γ': { name: msg('formula-mechanics-solar-declination-gamma-name'), unit: 'rad' },
    'δ': { name: msg('formula-mechanics-solar-declination-delta-name'), unit: '°' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-solar-declination-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-solar-declination-explanation-novice'),
    school: msg('formula-mechanics-solar-declination-explanation-school'),
  },
  compute: solarDeclination,
  examples: [{ args: [1.35], expected: -0.29364139585734733, note: 'about 20 March: near the equinox' }],
  textSource: 'spark',
  reviewed: false,
});
