import { msg } from '../../knowledge/messages.js';
import { beaker, ch, FUN, room, supply } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_grand_chain: Preset = {
  id: 'grand-chain',
  grade: null,
  topic: FUN,
  title: msg('grand-chain-title'),
  question: msg('grand-chain-question'),
  params: { ...room, ...beaker, action: 'heat-to', target: 30, substance: 'water', startTemp: 20, heater: { id: 'bunsen-burner', rating: 1200, knob: 1 } },
  plan: [
    { kind: 'add', substance: 'table-salt', mass: 0.007, temperature: 20 },
    { kind: 'operation', action: 'pass-current', supply: supply(0.4), duration: 5 },
    { kind: 'operation', action: 'heat-to', target: 70, heater: { id: 'bunsen-burner', rating: 1200, knob: 1 } },
    { kind: 'operation', action: 'pass-current', supply: supply(0.4), duration: 5 },
  ],
  choices: [ch('more', msg('grand-chain-choices')), ch('less', msg('grand-chain-choices-2')), ch('same', msg('grand-chain-choices-3'))],
  formulas: ['electrical.cell-current', 'thermal.heat-for-temperature-change'],
  asides: [msg('grand-chain-aside-joule-equivalent')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'grand-chain', presets: [preset_grand_chain] });
