import { msg } from '../../knowledge/messages.js';
import { beaker, DENSITY_TABLE, PRESSURE, room } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_hydrostatic_weighing: Preset = {
  ask: msg('hydrostatic-weighing-ask'),
  id: 'hydrostatic-weighing',
  grade: 7,
  topic: PRESSURE,
  title: msg('hydrostatic-weighing-title'),
  question: msg('hydrostatic-weighing-question'),
  params: { ...room, ...beaker, size: 0.5, liters: 0.2, action: 'settle', substance: 'water', startTemp: 20 },
  guided: true,
  plan: [
    { kind: 'hang', substance: 'aluminium', mass: 0.4, into: 'air', label: msg('hydrostatic-weighing-plan-label') },
    { kind: 'hang', substance: 'aluminium', mass: 0.4, into: 'liquid', label: msg('hydrostatic-weighing-plan-label') },
  ],
  choices: DENSITY_TABLE,
  choicesAt: 'end',
  choiceTable: 'density',
  asides: [msg('hydrostatic-weighing-aside-bilancetta')],
  formulas: ['mechanics.buoyant-by-weighing', 'mechanics.buoyant-force', 'mechanics.weight'],
  quoteHas: 'Архімеда',
  programs: [{ program: 'ua-nus-2023-holovko', grade: 7, topic: 'Тема 3. Тиск твердих тіл, рідин і газів', match: 'same', quote: 'вимірювання й визначення: атмосферного й гідростатичного тиску; виштовхувальної сили' }, { program: 'ua-nus-2023-kreminskyi', grade: 7, item: 'ЛР № 9', topic: 'Тема 3. Взаємодія тіл. Сили в природі', match: 'same', quote: '№ 9. Гідростатичне зважування тіла.', textbook: { source: 'ua-textbook-2024-bariakhtar-physics-7', at: '§ 34, лабораторна робота № 9, с. 243' } }],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'hydrostatic-weighing', presets: [preset_hydrostatic_weighing] });
