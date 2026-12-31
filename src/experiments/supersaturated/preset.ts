import { msg } from '../../knowledge/messages.js';
import { ch, room, SOLUTIONS } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_supersaturated: Preset = {
  ask: msg('supersaturated-ask'),
  id: 'supersaturated',
  grade: 9,
  topic: SOLUTIONS,
  title: msg('supersaturated-title'),
  question: msg('supersaturated-question'),
  params: { ...room, vessel: 'test-tube', size: 0.02, material: 'glass', liters: 0.004, action: 'heat-to', target: 70, substance: 'water', startTemp: 20, heater: { id: 'spirit-lamp', rating: 100, knob: 1 } },
  setup: [{ kind: 'add', substance: 'sodium-acetate', mass: 0.02, temperature: 20 }],
  plan: [
    { kind: 'operation', action: 'cool-to', target: 22, label: msg('supersaturated-plan-label') },
    { kind: 'add', substance: 'sodium-acetate', mass: 0.0002, temperature: 20, label: msg('supersaturated-plan-label-2') },
    { kind: 'operation', action: 'settle', label: msg('supersaturated-plan-label-3') },
  ],
  choices: [
    ch('on-cooling', msg('supersaturated-choices')),
    ch('warm', msg('supersaturated-choices-2')),
    ch('cold', msg('supersaturated-choices-3')),
    ch('nothing', msg('supersaturated-choices-4')),
  ],
  formulas: ['thermal.heat-of-solution', 'thermal.crystals-on-cooling'],
  programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 1. Досліджуємо розчинність речовин і розчини', match: 'same', quote: 'Виготовлення та дослідження пересичених розчинів.' }],
  asides: [msg('supersaturated-aside-hand-warmer')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'supersaturated', presets: [preset_supersaturated] });
