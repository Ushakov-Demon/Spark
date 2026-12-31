import { msg } from '../../knowledge/messages.js';
import { beaker, ch, ELECTRIC, room, supply } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_does_water_conduct: Preset = {
  ask: msg('does-water-conduct-ask'),
  id: 'does-water-conduct',
  grade: 8,
  topic: ELECTRIC,
  title: msg('does-water-conduct-title'),
  question: msg('does-water-conduct-question'),
  params: { ...room, ...beaker, action: 'pass-current', substance: 'water', startTemp: 20, supply: supply(0.4), duration: 5 },
  plan: [
    { kind: 'add', substance: 'table-salt', mass: 0.007, temperature: 20 },
    { kind: 'operation', action: 'pass-current', supply: supply(0.4), duration: 5 },
  ],
  choices: [ch('well', msg('does-water-conduct-choices')), ch('barely', msg('does-water-conduct-choices-2')), ch('never', msg('does-water-conduct-choices-3'))],
  formulas: ['electrical.cell-resistance', 'electrical.cell-current'],
  programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 2. Досліджуємо хімічні реакції в розчинах', match: 'same', quote: 'Дослідження електропровідності розчинів електролітів і неелектролітів.' }],
  asides: [msg('does-water-conduct-aside-arrhenius')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'does-water-conduct', presets: [preset_does_water_conduct] });
