import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_HOOKE } from '../../curriculum.js';

/** Hooke's law: the elastic force of a stretched spring F = k·x (x — the extension). */
export const elasticForce = (stiffness: number, extension: number): number => stiffness * extension;

export default defineFormula({
  id: 'mechanics.hooke',
  law: 'hooke',
  title: msg('formula-mechanics-hooke'),
  latex: 'F_{пруж} = k \\cdot x',
  plain: 'F = k · x',
  argSymbols: ['k', 'x'],
  resultSymbol: 'F',
  variables: {
    F: { name: msg('formula-mechanics-hooke-f-name'), unit: 'N' },
    k: { name: msg('formula-mechanics-hooke-k-name'), unit: 'N/m' },
    x: { name: msg('formula-mechanics-hooke-x-name'), unit: 'm', meaning: { school: msg('formula-mechanics-hooke-meaning-school') } },
  },
  curriculum: UA_HOOKE,
  explanation: {
    novice: msg('formula-mechanics-hooke-explanation-novice'),
    school: msg('formula-mechanics-hooke-explanation-school'),
  },
  compute: elasticForce,
  examples: [{ args: [25, 0.04], expected: 1, note: 'a 25 N/m spring stretched by 4 cm' }],
  textSource: 'spark',
  reviewed: false,
});
