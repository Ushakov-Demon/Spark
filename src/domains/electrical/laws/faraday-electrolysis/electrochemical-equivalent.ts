import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_FARADAY } from '../../curriculum.js';

/** Electrochemical equivalent from an electrolysis: k = Δm / (I·t) — the mass put on the electrode per coulomb. */
export const electrochemicalEquivalent = (massGain: number, current: number, time: number): number => massGain / (current * time);

export default defineFormula({
  id: 'electrical.electrochemical-equivalent',
  law: 'faraday-electrolysis',
  title: msg('formula-electrical-electrochemical-equivalent'),
  latex: 'k = \\dfrac{\\Delta m}{I t}',
  plain: 'k = Δm / (I·t)',
  argSymbols: ['Δm', 'I', 't'],
  resultSymbol: 'k',
  variables: {
    'Δm': { name: msg('formula-electrical-electrochemical-equivalent-m-name'), unit: 'kg' },
    'I': { name: msg('formula-electrical-ohm-current-i-name'), unit: 'A' },
    't': { name: msg('formula-electrical-electrochemical-equivalent-t-name'), unit: 's' },
    'k': { name: msg('formula-electrical-electrochemical-equivalent-k-name'), unit: 'kg/C' },
  },
  curriculum: UA_FARADAY,
  explanation: {
    novice: msg('formula-electrical-electrochemical-equivalent-explanation-novice'),
    school: msg('formula-electrical-electrochemical-equivalent-explanation-school'),
  },
  compute: electrochemicalEquivalent,
  examples: [{ args: [0.000197, 1, 600], expected: 3.283333333333333e-7, note: '197 mg of copper in 10 min at 1 A, kg/C' }],
  textSource: 'spark',
  reviewed: false,
});
