import { msg } from '../../knowledge/messages.js';
import { beaker, ch, hotplate, room, THERMAL } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_alcohol_vs_water: Preset = {
  ask: msg('alcohol-vs-water-ask'),
  id: 'alcohol-vs-water',
  grade: 8,
  topic: THERMAL,
  title: msg('alcohol-vs-water-ask'),
  question: msg('alcohol-vs-water-question'),
  params: { ...room, ...beaker, action: 'boil', substance: 'ethanol', startTemp: 20, heater: hotplate },
  choices: [ch('alcohol', msg('alcohol-vs-water-choices')), ch('water', msg('preset-water-controls-label')), ch('equal', msg('preset-choice-equal'))],
  formulas: ['thermal.heat-for-temperature-change'],
  programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 7, item: 'Тема 3. Досліджуємо речовини та суміші', match: 'related', quote: 'Визначення фізичних властивостей речовин (пластичність, крихкість / твердість, електропровідність, колір, температура кипіння / плавлення).' }],
  predict: true,
  asides: [msg('alcohol-vs-water-aside-aqua-ardens')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'alcohol-vs-water', presets: [preset_alcohol_vs_water] });
