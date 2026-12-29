import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** A liquid under so many pascals more: its volume shrinks by the share κ·Δp, V′ = V·(1 − κ·Δp) (κ — its compressibility). */
export const compressedVolume = (volume: number, compressibility: number, extra: number): number => volume * (1 - compressibility * extra);

export default defineFormula({
  id: 'mechanics.compressibility',
  law: 'compressibility',
  title: msg('formula-mechanics-compressibility'),
  latex: "V' = V \\cdot (1 - \\kappa \\, \\Delta p)",
  plain: 'V′ = V · (1 − κ·Δp)',
  argSymbols: ['V', 'κ', 'Δp'],
  resultSymbol: 'V′',
  variables: {
    'V′': { name: msg('formula-mechanics-compressibility-v-name'), unit: 'm³' },
    V: { name: msg('formula-mechanics-compressibility-v-name-2'), unit: 'm³' },
    'κ': { name: msg('formula-mechanics-compressibility-variables-name'), unit: '1/Pa' },
    'Δp': { name: msg('formula-mechanics-compressibility-p-name'), unit: 'Pa' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-compressibility-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-compressibility-explanation-novice'),
    school: msg('formula-mechanics-compressibility-explanation-school'),
  },
  compute: compressedVolume,
  examples: [{ args: [1e-6, 4.6e-10, 100000], expected: 9.99954e-7, note: '1 mL of water under one more atmosphere' }],
  textSource: 'spark',
  reviewed: false,
});
