import { msg } from '../../knowledge/messages.js';
import { ch, hotplate, pot, room, THERMAL } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_boil_a_litre: Preset = {
  id: 'boil-a-litre',
  grade: 8,
  topic: THERMAL,
  title: msg('boil-a-litre-title'),
  question: msg('boil-a-litre-question'),
  params: { ...room, ...pot, action: 'boil', substance: 'water', startTemp: 20, heater: hotplate },
  formulas: ['thermal.heat-for-temperature-change'],
  choices: [ch('longer', msg('boil-a-litre-choices')), ch('paper', msg('boil-a-litre-choices-2')), ch('shorter', msg('boil-a-litre-choices-3'))],
  programs: [{ program: 'ua-nus-2023-kreminskyi', grade: 8, item: 'ЛР № 10', topic: 'Тема 3. Електричні явища. Електричний струм', match: 'related', quote: '№ 10. Визначення ККД електричного нагрівника.' }],
  asides: [msg('boil-a-litre-aside-kettle')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'boil-a-litre', presets: [preset_boil_a_litre] });
