import { msg } from '../../knowledge/messages.js';
import { ch, pot, room, THERMAL } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_salt_in_pot: Preset = {
  ask: msg('salt-in-pot-ask'),
  id: 'salt-in-pot',
  grade: 8,
  topic: THERMAL,
  title: msg('salt-in-pot-title'),
  question: msg('salt-in-pot-question'),
  params: { ...room, vessel: 'pot', size: 1, material: 'steel', liters: 0.1 / 2.17, action: 'melt', substance: 'table-salt', startTemp: 20, heater: { id: 'gas-hob', rating: 1750, knob: 1 } },
  plan: [
    { kind: 'fresh', set: { vessel: 'crucible', size: 0.05, material: 'porcelain' }, label: msg('salt-in-pot-plan-label') },
    { kind: 'operation', action: 'melt', cooler: { id: 'muffle-furnace', setpoint: 900 }, label: msg('salt-in-pot-plan-label-2') },
  ],
  choices: [ch('melts', msg('salt-in-pot-choices')), ch('too-cold', msg('salt-in-pot-choices-2')), ch('pot-burns', msg('salt-in-pot-choices-3'))],
  formulas: ['thermal.latent-heat', 'thermal.heat-for-temperature-change'],
  programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 7, item: 'Тема 3. Досліджуємо речовини та суміші', match: 'related', quote: 'Визначення фізичних властивостей речовин (пластичність, крихкість / твердість, електропровідність, колір, температура кипіння / плавлення).' }],
  quoteHas: 'плавлен',
  asides: [msg('salt-in-pot-aside-raoult')],
  expect: 'stalls',
};

export const card = defineVesselCard({ kind: 'salt-in-pot', presets: [preset_salt_in_pot] });
