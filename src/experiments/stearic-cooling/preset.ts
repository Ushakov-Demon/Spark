import { msg } from '../../knowledge/messages.js';
import { ch, room, THERMAL } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_stearic_cooling: Preset = {
  id: 'stearic-cooling',
  grade: 8,
  topic: THERMAL,
  title: msg('stearic-cooling-title'),
  question: msg('stearic-cooling-question'),
  params: { ...room, vessel: 'test-tube', size: 0.02, material: 'glass', liters: 10 / 940.8, action: 'melt', substance: 'stearic-acid', startTemp: 20, heater: { id: 'spirit-lamp', rating: 100, knob: 1 } },
  plan: [{ kind: 'operation', action: 'freeze', label: msg('stearic-cooling-plan-label') }],
  choices: [ch('stays', msg('stearic-cooling-choices')), ch('falls', msg('stearic-cooling-choices-2')), ch('rises', msg('stearic-cooling-choices-3'))],
  formulas: ['thermal.latent-heat'],
  quoteHas: 'плавлен',
  programs: [{ program: 'oxfordaqa-igcse-sciences', item: 'Physics RP 3', match: 'same', quote: 'Cooling curves (P). Investigating the cooling curve of stearic acid.' }],
  asides: [msg('stearic-cooling-aside-chevreul')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'stearic-cooling', presets: [preset_stearic_cooling] });
