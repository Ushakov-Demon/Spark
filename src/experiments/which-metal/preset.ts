import { msg } from '../../knowledge/messages.js';
import { ch, THERMAL } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_which_metal: Preset = {
  ask: msg('which-metal-ask'),
  id: 'which-metal',
  grade: 8,
  topic: THERMAL,
  title: msg('which-metal-title'),
  question: msg('which-metal-question'),
  // In a calorimeter with its lid on: the heat stays in, the comparison is about the metals.
  params: { roomTemp: 20, lid: true, vessel: 'calorimeter', size: 0.25, material: 'aluminium', liters: 0.15, action: 'settle', substance: 'water', startTemp: 20 },
  setup: [{ kind: 'add', substance: 'aluminium', mass: 0.1, temperature: 100 }],
  choices: [ch('al', msg('which-metal-choices')), ch('cu', msg('which-metal-choices-2')), ch('same', msg('which-metal-choices-3'))],
  formulas: ['thermal.heat-for-temperature-change', 'thermal.equilibrium-temperature'],
  quoteHas: 'баланс',
  programs: [{ program: 'ua-nus-2023-kreminskyi', grade: 8, item: 'ЛР № 4', topic: 'Тема 2. Внутрішня енергія. Теплові явища', match: 'related', quote: '№ 4. Визначення питомої теплоємності речовини.' }],
  asides: [msg('which-metal-aside-dulong-petit')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'which-metal', presets: [preset_which_metal] });
