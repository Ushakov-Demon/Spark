import { msg } from '../../knowledge/messages.js';
import { beaker, ch, PRESSURE, room } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_archimedes_salt: Preset = {
  id: 'archimedes-salt',
  grade: 7,
  topic: PRESSURE,
  title: msg('archimedes-salt-title'),
  question: msg('archimedes-salt-question'),
  params: { ...room, ...beaker, size: 0.5, liters: 0.15, action: 'settle', substance: 'water', startTemp: 20 },
  guided: true,
  plan: [
    { kind: 'hang', substance: 'aluminium', mass: 0.25, into: 'air' },
    { kind: 'hang', substance: 'aluminium', mass: 0.25, into: 'liquid' },
    { kind: 'add', substance: 'table-salt', mass: 0.04, temperature: 20 },
    { kind: 'hang', substance: 'aluminium', mass: 0.25, into: 'liquid' },
  ],
  choices: [ch('fresh', msg('archimedes-salt-choices')), ch('salt', msg('archimedes-salt-choices-2')), ch('same', msg('archimedes-salt-choices-3'))],
  asides: [msg('archimedes-salt-aside-plimsoll')],
  formulas: ['mechanics.buoyant-by-weighing', 'mechanics.buoyant-force', 'mechanics.weight'],
  quoteHas: 'Архімеда',
  programs: [{ program: 'ua-nus-2023-kreminskyi', grade: 7, item: 'ЛР № 9', topic: 'Тема 3. Взаємодія тіл. Сили в природі', match: 'related', quote: '№ 9. Гідростатичне зважування тіла.', textbook: { source: 'ua-textbook-2024-bariakhtar-physics-7', at: '§ 34, лабораторна робота № 9, с. 243' } }],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'archimedes-salt', presets: [preset_archimedes_salt] });
