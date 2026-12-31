import { msg } from '../../knowledge/messages.js';
import { ch, pot, THERMAL } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_lid_or_not: Preset = {
  id: 'lid-or-not',
  grade: 8,
  topic: THERMAL,
  title: msg('lid-or-not-title'),
  question: msg('lid-or-not-question'),
  params: { ...pot, roomTemp: 20, lid: true, action: 'boil', substance: 'water', startTemp: 20, heater: { id: 'gas-hob', rating: 1500, knob: 1 } },
  // Two real runs side by side: the second starts afresh (cold pot, fresh water) — only the lid differs.
  plan: [
    { kind: 'fresh', lid: false, label: msg('lid-or-not-plan-label') },
    { kind: 'operation', action: 'boil', heater: { id: 'gas-hob', rating: 1500, knob: 1 } },
  ],
  choices: [ch('lid', msg('lid-or-not-choices')), ch('no-lid', msg('lid-or-not-choices-2')), ch('equal', msg('preset-choice-equal'))],
  formulas: ['thermal.heat-for-temperature-change', 'thermal.latent-heat'],
  quoteHas: 'пароутвор',
  asides: [msg('lid-or-not-aside-papin')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'lid-or-not', presets: [preset_lid_or_not] });
