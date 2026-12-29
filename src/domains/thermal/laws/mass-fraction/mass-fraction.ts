import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_CHEM } from '../../curriculum.js';

/** Mass fraction of a dissolved substance: its mass over the solution's (water and substance together), w = m_s / m_sol. */
export const massFraction = (solute: number, solution: number): number => solute / solution;

export default defineFormula({
  id: 'thermal.mass-fraction',
  law: 'mass-fraction',
  title: msg('formula-thermal-mass-fraction'),
  latex: 'w = \\dfrac{m_{р.р.}}{m_{розч}}',
  plain: 'w = m_р.р. / m_розч',
  argSymbols: ['m_р.р.', 'm_розч'],
  resultSymbol: 'w',
  variables: {
    w: { name: msg('formula-thermal-mass-fraction-w-name'), unit: '' },
    'm_р.р.': { name: msg('formula-thermal-mass-fraction-m-name'), unit: 'kg' },
    m_розч: { name: msg('formula-thermal-mass-fraction-m-name-2'), unit: 'kg', meaning: { school: msg('formula-thermal-mass-fraction-meaning-school') } },
  },
  curriculum: UA_CHEM('Виготовлення розчинів із заданою масовою часткою розчиненої речовини.'),
  explanation: {
    novice: msg('formula-thermal-mass-fraction-explanation-novice'),
    school: msg('formula-thermal-mass-fraction-explanation-school'),
  },
  compute: massFraction,
  examples: [{ args: [0.005, 0.05], expected: 0.1, note: '5 g of salt in 50 g of solution' }],
  textSource: 'spark',
  reviewed: false,
});
