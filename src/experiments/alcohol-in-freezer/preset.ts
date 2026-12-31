import { msg } from '../../knowledge/messages.js';
import { beaker, ch, FUN, room } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_alcohol_in_freezer: Preset = {
  ask: msg('alcohol-in-freezer-ask'),
  id: 'alcohol-in-freezer',
  grade: null,
  topic: FUN,
  title: msg('alcohol-in-freezer-title'),
  question: msg('alcohol-in-freezer-question'),
  params: { ...room, ...beaker, action: 'freeze', substance: 'ethanol', startTemp: 20, cooler: { id: 'freezer', setpoint: -18 } },
  choices: [ch('yes', msg('alcohol-in-freezer-choices')), ch('no', msg('alcohol-in-freezer-choices-2'))],
  formulas: ['thermal.latent-heat'],
  quoteHas: 'плавлен',
  asides: [msg('alcohol-in-freezer-aside-fahrenheit-spirit')],
  expect: 'impossible',
};

export const card = defineVesselCard({ kind: 'alcohol-in-freezer', presets: [preset_alcohol_in_freezer] });
