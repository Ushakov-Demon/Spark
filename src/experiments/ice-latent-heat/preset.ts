import { msg } from '../../knowledge/messages.js';
import { ch, THERMAL } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_ice_latent_heat: Preset = {
  ask: msg('ice-latent-heat-ask'),
  id: 'ice-latent-heat',
  grade: 8,
  topic: THERMAL,
  title: msg('ice-latent-heat-title'),
  question: msg('ice-latent-heat-question'),
  params: { roomTemp: 20, lid: true, vessel: 'calorimeter', size: 0.25, material: 'aluminium', liters: 0.15, action: 'settle', substance: 'water', startTemp: 45 },
  plan: [
    { kind: 'add', substance: 'water', mass: 0.02, temperature: -1, frozen: true, label: msg('ice-latent-heat-plan-label') },
    { kind: 'operation', action: 'settle', label: msg('ice-latent-heat-plan-label-2') },
  ],
  choices: [ch('table', msg('ice-latent-heat-choices')), ch('less', msg('ice-latent-heat-choices-2')), ch('more', msg('ice-latent-heat-choices-3'))],
  formulas: ['thermal.latent-heat', 'thermal.heat-for-temperature-change'],
  quoteHas: 'плавлен',
  programs: [{ program: 'ua-nus-2023-holovko', grade: 8, topic: 'Тема 1. Теплові явища', match: 'related', quote: 'зміни агрегатних станів внаслідок поглинання / виділення тепла' }, { program: 'ua-nus-2023-kreminskyi', grade: 8, item: 'ЛР № 5', topic: 'Тема 2. Внутрішня енергія. Теплові явища', match: 'same', quote: '№ 5. Вимірювання питомої теплоти плавлення льоду.' }],
  asides: [msg('ice-latent-heat-aside-ice-king')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'ice-latent-heat', presets: [preset_ice_latent_heat] });
