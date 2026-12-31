import { msg } from '../../knowledge/messages.js';
import { ch, hotplate, room, THERMAL } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_sea_salt: Preset = {
  id: 'sea-salt',
  grade: 8,
  topic: THERMAL,
  title: msg('sea-salt-title'),
  question: msg('sea-salt-question'),
  params: { ...room, vessel: 'pot', size: 1, material: 'steel', liters: 0.5, action: 'boil', substance: 'water', startTemp: 20, heater: hotplate },
  plan: [
    { kind: 'add', substance: 'table-salt', mass: 0.018, temperature: 20 },
    { kind: 'operation', action: 'evaporate', heater: hotplate },
  ],
  choices: [ch('all', msg('sea-salt-choices')), ch('some', msg('sea-salt-choices-2')), ch('none', msg('sea-salt-choices-3'))],
  formulas: ['thermal.latent-heat'],
  programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 7, item: 'Тема 3. Досліджуємо речовини та суміші', match: 'same', quote: 'Способи й особливості виділення солі й цукру з їх розчинів.' }],
  quoteHas: 'пароутвор',
  asides: [msg('sea-salt-aside-salt-march')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'sea-salt', presets: [preset_sea_salt] });
