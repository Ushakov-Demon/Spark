import { COMPONENTS } from '../../components/index.js';
import { msg } from '../../knowledge/messages.js';
import { beaker, celsiusText, ch, FUN, massText, room, supply, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_grand_chain: Preset = varied(
  {
    id: 'grand-chain',
    grade: null,
    topic: FUN,
    title: msg('grand-chain-title'),
    choices: [ch('more', msg('grand-chain-choices')), ch('less', msg('grand-chain-choices-2')), ch('same', msg('grand-chain-choices-3'))],
    formulas: ['electrical.cell-current', 'thermal.heat-for-temperature-change'],
    asides: [msg('grand-chain-aside-joule-equivalent')],
    expect: 'reached',
  },
  {
    // Any amount of salt (the beaker is chosen to hold it; what does not dissolve lies on the bottom), and heat the solution the second time to any temperature above the first 30 °C, short of boiling (at 100 °C the water would boil away).
    controls: [
      { id: 'salt', label: msg('grand-chain-salt'), kind: 'number', unit: 'g', min: 0.001, max: 10000, step: 0, value: 7 },
      { id: 'hot', label: msg('grand-chain-hot'), kind: 'number', unit: 'degC', min: 31, max: 99, step: 0, value: 70 },
    ],
    build: (v) => {
      const salt = Number(v['salt']);
      const hot = Number(v['hot']);
      return {
        question: msg('grand-chain-question-of', { salt: massText(salt), warm: celsiusText(30), hot: celsiusText(hot) }),
        params: { ...room, ...vesselFor(beaker, beaker.liters + salt / 1000 / COMPONENTS['sodium-chloride'].phases.solid!.density!.value), liters: beaker.liters, action: 'heat-to', target: 30, substance: 'water', startTemp: 20, heater: { id: 'bunsen-burner', rating: 1200, knob: 1 } },
        plan: [
          { kind: 'add', substance: 'table-salt', mass: salt / 1000, temperature: 20 },
          { kind: 'operation', action: 'pass-current', supply: supply(0.4), duration: 5 },
          { kind: 'operation', action: 'heat-to', target: hot, heater: { id: 'bunsen-burner', rating: 1200, knob: 1 } },
          { kind: 'operation', action: 'pass-current', supply: supply(0.4), duration: 5 },
        ],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'grand-chain', presets: [preset_grand_chain] });
