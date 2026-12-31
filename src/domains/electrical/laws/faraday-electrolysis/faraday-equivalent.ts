import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_FARADAY } from '../../curriculum.js';

/** A substance's electrochemical equivalent from its molar mass and valence: k = M / (z·F), the mass a coulomb carries. */
export const faradayEquivalent = (molarMass: number, electrons: number, faraday: number): number => molarMass / (electrons * faraday);

export default defineFormula({
  id: 'electrical.faraday-equivalent',
  law: 'faraday-electrolysis',
  title: msg('formula-electrical-faraday-equivalent'),
  latex: 'k = \\dfrac{M}{z \\cdot F}',
  plain: 'k = M / (z · F)',
  argSymbols: ['M', 'z', 'F'],
  resultSymbol: 'k',
  variables: {
    M: { name: msg('formula-electrical-faraday-equivalent-m-name'), unit: 'kg/mol' },
    z: { name: msg('formula-electrical-faraday-equivalent-z-name'), unit: '' },
    F: { name: msg('formula-electrical-faraday-equivalent-f-name'), unit: 'C/mol' },
    k: { name: msg('formula-electrical-faraday-equivalent-k-name'), unit: 'kg/C' },
  },
  curriculum: UA_FARADAY,
  explanation: {
    novice: msg('formula-electrical-faraday-equivalent-explanation-novice'),
    school: msg('formula-electrical-faraday-equivalent-explanation-school'),
  },
  compute: faradayEquivalent,
  examples: [{ args: [0.06355, 2, 96485.33212], expected: 3.293246683390283e-7, note: 'copper, two electrons an atom, kg/C' }],
  textSource: 'spark',
  reviewed: false,
});
