import { msg } from '../../knowledge/messages.js';
import { beaker, ch, MEDIA, room } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_resistance_temperature: Preset = {
  id: 'resistance-temperature',
  ask: msg('resistance-temperature-ask'),
  grade: 9,
  topic: MEDIA,
  title: msg('resistance-temperature-title'),
  question: msg('resistance-temperature-question'),
  // The first reading at room temperature; the heater goes in with the first heating.
  params: { ...room, ...beaker, action: 'settle', substance: 'water', startTemp: 20 },
  guided: true,
  plan: [
    { kind: 'bench', command: { type: 'lab.ohm' } },
    ...[40, 60, 80].flatMap((target) => [
      { kind: 'operation', action: 'heat-to', target, heater: { id: 'immersion-heater', rating: 500, knob: 1 } } as const,
      { kind: 'bench', command: { type: 'lab.ohm' } } as const,
    ]),
  ],
  choices: [ch('grows', msg('resistance-temperature-choices')), ch('falls', msg('resistance-temperature-choices-2')), ch('same', msg('preset-heat-of-solution-list-choices-4'))],
  choicesAt: 'end',
  answerOnBoard: ['alphaT:'],
  board: 'measurements',
  formulas: ['electrical.resistance-temperature', 'electrical.temperature-coefficient'],
  programs: [{ program: 'ua-nus-2023-kreminskyi', grade: 9, item: 'ЛР № 1', topic: 'Тема 1. Електричний струм у різних середовищах', match: 'same', quote: '№ 1. Дослідження залежності електричного опору провідника від температури.' }],
  asides: [msg('resistance-temperature-aside-siemens')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'resistance-temperature', presets: [preset_resistance_temperature] });
