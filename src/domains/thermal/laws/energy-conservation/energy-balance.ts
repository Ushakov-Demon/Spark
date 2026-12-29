import { joules } from '../../../../core/units.js';
import type { Joules } from '../../../../core/units.js';
import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** ΔU = Q_received − Q_given: energy conservation for one body over a time step. */
export const energyBalance = (received: Joules, given: Joules): Joules => joules(received - given);

export default defineFormula({
  id: 'thermal.energy-balance',
  law: 'energy-conservation',
  title: msg('formula-thermal-energy-balance'),
  latex: '\\Delta U = Q_{in} - Q_{out}',
  plain: 'ΔU = Q_in − Q_out',
  argSymbols: ['Q_in', 'Q_out'],
  resultSymbol: 'ΔU',
  variables: {
    ΔU: { name: msg('formula-thermal-energy-balance-u-name'), unit: 'J' },
    Q_in: { name: msg('formula-thermal-energy-balance-q-in-name'), unit: 'J' },
    Q_out: { name: msg('formula-thermal-energy-balance-q-out-name'), unit: 'J' },
  },
  curriculum: [
    { program: 'ua-nus-2023-holovko', grade: 8, depth: 'qualitative', quote: 'Внутрішня енергія та способи її зміни.' },
    { program: 'ua-2017', grade: 8, depth: 'qualitative', quote: 'Внутрішня енергія. Способи зміни внутрішньої енергії тіла.' },
  ],
  explanation: {
    novice: msg('formula-thermal-energy-balance-explanation-novice'),
    school: msg('formula-thermal-energy-balance-explanation-school'),
  },
  compute: energyBalance,
  examples: [{ args: [joules(5000), joules(1200)], expected: 3800, note: 'Отримало 5 кДж, віддало 1,2 кДж' }],
  textSource: 'spark',
  reviewed: false,
});
