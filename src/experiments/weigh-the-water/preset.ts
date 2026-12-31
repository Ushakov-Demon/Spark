import { msg } from '../../knowledge/messages.js';
import { ch, FUN, hotplate, pot, room } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_weigh_the_water: Preset = {
  ask: msg('weigh-the-water-ask'),
  id: 'weigh-the-water',
  grade: null,
  topic: FUN,
  title: msg('weigh-the-water-title'),
  question: msg('weigh-the-water-question'),
  params: { ...room, ...pot, action: 'freeze', substance: 'water', startTemp: 20, cooler: { id: 'freezer', setpoint: -18 } },
  plan: [
    { kind: 'weigh', scale: 'kitchen-scale' },
    { kind: 'operation', action: 'boil', heater: hotplate },
    { kind: 'weigh', scale: 'kitchen-scale' },
  ],
  choices: [ch('heavier', msg('weigh-the-water-choices')), ch('lighter', msg('weigh-the-water-choices-2')), ch('same', msg('weigh-the-water-choices-3'))],
  formulas: ['thermal.latent-heat'],
  quoteHas: 'плавлен',
  asides: [msg('weigh-the-water-aside-grave')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'weigh-the-water', presets: [preset_weigh_the_water] });
