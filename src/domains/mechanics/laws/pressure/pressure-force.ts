import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { UA_PRESSURE } from '../../curriculum.js';

/** The force of a pressure on an area, N: F = p·S — the definition of pressure turned round. */
export const pressureForce = (pressure: number, area: number): number => pressure * area;

export default defineFormula({
  id: 'mechanics.pressure-force',
  law: 'pressure',
  title: msg('formula-mechanics-pressure-force'),
  latex: 'F = p S',
  plain: 'F = p·S',
  argSymbols: ['p', 'S'],
  resultSymbol: 'F',
  variables: {
    'p': { name: msg('formula-mechanics-pressure-force-p-name'), unit: 'Pa' },
    'S': { name: msg('formula-mechanics-pressure-force-s-name'), unit: 'm²' },
    'F': { name: msg('formula-mechanics-pressure-force-f-name'), unit: 'N' },
  },
  curriculum: UA_PRESSURE,
  explanation: {
    novice: msg('formula-mechanics-pressure-force-explanation-novice'),
    school: msg('formula-mechanics-pressure-force-explanation-school'),
  },
  compute: pressureForce,
  examples: [{ args: [101325, 0.0001], expected: 10.1325, note: 'the air on a square centimetre' }],
  textSource: 'spark',
  reviewed: false,
});
