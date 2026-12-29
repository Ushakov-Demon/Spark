import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_INDUCTION } from '../../curriculum.js';

/** The EMF from the current it drives through a circuit of resistance R: ε = I·R. */
export const emfFromCurrent = (current: number, resistance: number): number => current * resistance;

export default defineFormula({
  id: 'electrical.induced-emf',
  law: 'electromagnetic-induction',
  title: msg('formula-electrical-induced-emf'),
  latex: '\\varepsilon = -N\\,\\dfrac{\\Delta\\Phi}{\\Delta t} = I\\,(R_\\text{к} + R_\\text{A})',
  plain: 'ε = −N·ΔΦ/Δt = I·(R_к + R_A)',
  argSymbols: ['I', 'R'],
  resultSymbol: 'ε',
  variables: {
    'ε': { name: msg('formula-electrical-induced-emf-variables-name'), unit: 'V' },
    I: { name: msg('formula-electrical-induced-emf-i-name'), unit: 'A' },
    R: { name: msg('formula-electrical-induced-emf-r-name'), unit: 'Ω' },
  },
  curriculum: UA_INDUCTION,
  explanation: {
    novice: msg('formula-electrical-induced-emf-explanation-novice'),
    school: msg('formula-electrical-induced-emf-explanation-school'),
  },
  compute: emfFromCurrent,
  examples: [{ args: [0.024, 7.1], expected: 0.1704, note: '24 mA through a 6 Ω coil and a 1 Ω meter' }],
  textSource: 'spark',
  reviewed: false,
});
