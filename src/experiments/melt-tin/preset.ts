import { msg } from '../../knowledge/messages.js';
import { ch, room, THERMAL } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_melt_tin: Preset = {
  id: 'melt-tin',
  grade: 8,
  topic: THERMAL,
  title: msg('melt-tin-title'),
  question: msg('melt-tin-question'),
  params: { ...room, vessel: 'crucible', size: 0.03, material: 'porcelain', liters: 0.05 / 7.289, action: 'melt', substance: 'tin', startTemp: 20, heater: { id: 'spirit-lamp', rating: 100, knob: 1 } },
  choices: [ch('stays', msg('melt-tin-choices')), ch('rises', msg('melt-tin-choices-2')), ch('falls', msg('melt-tin-choices-3'))],
  formulas: ['thermal.latent-heat', 'thermal.heat-for-temperature-change'],
  programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 7, item: 'Тема 3. Досліджуємо речовини та суміші', match: 'related', quote: 'Визначення фізичних властивостей речовин (пластичність, крихкість / твердість, електропровідність, колір, температура кипіння / плавлення).' }],
  quoteHas: 'плавлен',
  asides: [msg('melt-tin-aside-tin-pest')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'melt-tin', presets: [preset_melt_tin] });
