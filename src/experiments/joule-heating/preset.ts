import { msg } from '../../knowledge/messages.js';
import { beaker, ch, ELECTRIC, room, supply } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_joule_heating: Preset = {
  id: 'joule-heating',
  grade: 8,
  topic: ELECTRIC,
  title: msg('joule-heating-title'),
  question: msg('joule-heating-question'),
  params: { ...room, ...beaker, action: 'pass-current', substance: 'sea-water', startTemp: 20, supply: supply(1), duration: 10 },
  choices: [ch('few', msg('joule-heating-choices')), ch('tens', msg('joule-heating-choices-2')), ch('boils', msg('joule-heating-choices-3'))],
  formulas: ['electrical.joule-power', 'electrical.cell-current'],
  asides: [msg('joule-heating-aside-joule-water')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'joule-heating', presets: [preset_joule_heating] });
