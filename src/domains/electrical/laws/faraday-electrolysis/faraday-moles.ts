import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_FARADAY } from '../../curriculum.js';

/** Faraday's law: amount of gas at an electrode, n = Q / (z·F). */
export const faradayMoles = (charge: number, electrons: number): number => charge / (electrons * 96_485.33212);

export default defineFormula({
  id: 'electrical.faraday-moles',
  law: 'faraday-electrolysis',
  title: msg('formula-electrical-faraday-moles'),
  latex: 'n = \\frac{q}{z \\cdot F}',
  plain: 'n = q / (z · F)',
  argSymbols: ['q', 'z'],
  resultSymbol: 'n',
  variables: {
    n: { name: msg('formula-electrical-faraday-moles-n-name'), unit: 'mol' },
    q: { name: msg('formula-electrical-faraday-moles-q-name'), unit: 'C' },
    z: {
      name: msg('formula-electrical-faraday-moles-z-name'),
      unit: '',
      meaning: { school: msg('formula-electrical-faraday-moles-meaning-school') },
    },
    F: { name: msg('formula-electrical-faraday-moles-f-name'), unit: 'C/mol', meaning: { school: msg('formula-electrical-faraday-moles-meaning-school-2') } },
  },
  curriculum: UA_FARADAY,
  explanation: {
    novice: msg('formula-electrical-faraday-moles-explanation-novice'),
    school: msg('formula-electrical-faraday-moles-explanation-school'),
  },
  compute: faradayMoles,
  examples: [{ args: [96_485.33212, 2], expected: 0.5, note: 'Заряд одного моля електронів дає пів моля водню' }],
  textSource: 'spark',
  reviewed: false,
});
