import { msg } from '../../knowledge/messages.js';
import { ch, FUN, hotplate, room } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_oil_does_not_boil: Preset = {
  ask: msg('oil-does-not-boil-ask'),
  id: 'oil-does-not-boil',
  grade: null,
  topic: FUN,
  title: msg('oil-does-not-boil-title'),
  question: msg('oil-does-not-boil-question'),
  params: { ...room, vessel: 'pot', size: 1, material: 'steel', liters: 0.3, action: 'boil', substance: 'sunflower-oil', startTemp: 20, heater: hotplate },
  choices: [ch('boils', msg('oil-does-not-boil-choices')), ch('smokes', msg('oil-does-not-boil-choices-2'))],
  formulas: ['thermal.heat-for-temperature-change'],
  asides: [msg('oil-does-not-boil-aside-franklin')],
  expect: 'decomposes',
};

export const card = defineVesselCard({ kind: 'oil-does-not-boil', presets: [preset_oil_does_not_boil] });
