import { msg } from '../../knowledge/messages.js';
import { celsiusText, ch, hotplate, litresText, pot, room, THERMAL, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_boil_a_litre: Preset = varied(
  {
    id: 'boil-a-litre',
    grade: 8,
    topic: THERMAL,
    title: msg('boil-a-litre-title'),
    formulas: ['thermal.heat-for-temperature-change'],
    choices: [ch('longer', msg('boil-a-litre-choices')), ch('paper', msg('boil-a-litre-choices-2')), ch('shorter', msg('boil-a-litre-choices-3'))],
    programs: [{ program: 'ua-nus-2023-kreminskyi', grade: 8, item: 'ЛР № 10', topic: 'Тема 3. Електричні явища. Електричний струм', match: 'related', quote: '№ 10. Визначення ККД електричного нагрівника.' }],
    asides: [msg('boil-a-litre-aside-kettle')],
    expect: 'reached',
    // (So much water that the hob's 2 kW only make up for what the pot loses: it never boils.)
    alsoExpect: ['stalls'],
  },
  {
    // How much water and how warm: any amount (the pot is chosen to hold it), any start while it is still liquid water.
    controls: [
      { id: 'water', label: msg('boil-a-litre-water'), kind: 'number', unit: 'L', min: 0.001, max: 100, step: 0, value: 1 },
      { id: 'from', label: msg('boil-a-litre-from'), kind: 'number', unit: 'degC', min: 0, max: 99, step: 0, value: 20 },
    ],
    build: (v) => {
      const [water, from] = [Number(v['water']), Number(v['from'])];
      return {
        question: msg('boil-a-litre-question-of', { water: litresText(water), from: celsiusText(from) }),
        params: { ...room, ...vesselFor(pot, water), action: 'boil', substance: 'water', startTemp: from, heater: hotplate },
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'boil-a-litre', presets: [preset_boil_a_litre] });
