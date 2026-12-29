import { joules, seconds, watts } from '../../../../core/units.js';
import type { Joules, Seconds, Watts } from '../../../../core/units.js';
import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/** E = P·t — energy delivered by a source of constant power P during t. */
export const energyFromPower = (p: Watts, t: Seconds): Joules => joules(p * t);

export default defineFormula({
  id: 'thermal.energy-from-power',
  law: 'power',
  title: msg('formula-thermal-energy-from-power'),
  latex: 'E = P \\cdot t',
  plain: 'E = P · t',
  argSymbols: ['P', 't'],
  resultSymbol: 'E',
  variables: {
    E: { name: msg('formula-thermal-energy-from-power-e-name'), unit: 'J' },
    P: { name: msg('formula-thermal-energy-from-power-p-name'), unit: 'W' },
    t: { name: msg('formula-thermal-energy-from-power-t-name'), unit: 's' },
  },
  curriculum: [
    { program: 'ua-nus-2023-holovko', grade: 7, depth: 'quantitative', quote: 'Механічна робота. Потужність.' },
    { program: 'ua-nus-2023-holovko', grade: 8, depth: 'quantitative', quote: 'Робота й потужність електричного струму. Закон Джоуля–Ленца.' },
    { program: 'ua-2017', grade: 7, depth: 'quantitative', quote: 'Механічна робота. Потужність.' },
    { program: 'ua-2017', grade: 8, depth: 'quantitative', quote: 'Робота й потужність електричного струму. Закон Джоуля—Ленца.' },
  ],
  explanation: {
    novice: msg('formula-thermal-energy-from-power-explanation-novice'),
    school: msg('formula-thermal-energy-from-power-explanation-school'),
  },
  compute: energyFromPower,
  examples: [{ args: [watts(2000), seconds(60)], expected: 120_000, note: 'Чайник 2 кВт за хвилину' }],
  textSource: 'spark',
  reviewed: false,
});
