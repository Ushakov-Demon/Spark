import { msg } from '../../knowledge/messages.js';
import { beaker, ch, hotplate, room, SOLUTIONS, varied } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_grow_crystals: Preset = varied(
  {
    id: 'grow-crystals',
    grade: 9,
    topic: SOLUTIONS,
    title: msg('grow-crystals-title'),
    formulas: ['thermal.crystals-on-cooling'],
    programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 1. Досліджуємо розчинність речовин і розчини', match: 'same', quote: 'Вирощування кристалів.' }],
    asides: [msg('grow-crystals-aside-naica')],
    expect: 'reached',
  },
  {
    controls: [
      // At least what 100 mL do not dissolve at 20 °C (32 g), at most what they dissolve at 60 °C (61.8 g).
      { id: 'salt', label: msg('preset-salt-controls-label'), kind: 'number', unit: 'g', min: 35, max: 60, step: 5, value: 50 },
      { id: 'hot', label: msg('grow-crystals-hot-controls-label'), kind: 'number', unit: 'degC', min: 60, max: 80, step: 5, value: 60 },
    ],
    build: (v) => {
      const [salt, hot] = [Number(v['salt']), Number(v['hot'])];
      return {
        question: msg('grow-crystals-build-question', { salt: String(salt), hot: String(hot) }),
        params: { ...room, ...beaker, liters: 0.1, action: 'heat-to', target: hot, substance: 'water', startTemp: 20, heater: { ...hotplate, knob: 0.5 } },
        setup: [{ kind: 'add', substance: 'copper-sulfate', mass: salt / 1000, temperature: 20 }],
        plan: [{ kind: 'operation', action: 'cool-to', target: 20, cooler: { id: 'fridge', setpoint: 4 } }],
        choices: [ch('none', msg('grow-crystals-build-choices')), ch('part', msg('grow-crystals-build-choices-2')), ch('all', msg('grow-crystals-build-choices-3', { salt: String(salt) }))],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'grow-crystals', presets: [preset_grow_crystals] });
