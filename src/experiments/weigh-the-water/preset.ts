import { msg } from '../../knowledge/messages.js';
import { ch, FUN, hotplate, litresText, pot, room, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_weigh_the_water: Preset = varied(
  {
    ask: msg('weigh-the-water-ask'),
    id: 'weigh-the-water',
    grade: null,
    topic: FUN,
    title: msg('weigh-the-water-title'),
    choices: [ch('heavier', msg('weigh-the-water-choices')), ch('lighter', msg('weigh-the-water-choices-2')), ch('same', msg('weigh-the-water-choices-3'))],
    formulas: ['thermal.latent-heat'],
    quoteHas: 'плавлен',
    asides: [msg('weigh-the-water-aside-grave')],
    expect: 'reached',
    // (So much water that the freezer has not frozen it by the end of the step.)
    alsoExpect: ['will-reach'],
  },
  {
    // Any amount of water (the pot is chosen to hold it).
    controls: [{ id: 'water', label: msg('weigh-the-water-water'), kind: 'number', unit: 'L', min: 0.001, max: 100, step: 0, value: 1 }],
    build: (v) => {
      const water = Number(v['water']);
      return {
        question: msg('weigh-the-water-question-of', { water: litresText(water) }),
        params: { ...room, ...vesselFor(pot, water), action: 'freeze', substance: 'water', startTemp: 20, cooler: { id: 'freezer', setpoint: -18 } },
        plan: [
          { kind: 'weigh', scale: 'kitchen-scale' },
          { kind: 'operation', action: 'boil', heater: hotplate },
          { kind: 'weigh', scale: 'kitchen-scale' },
        ],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'weigh-the-water', presets: [preset_weigh_the_water] });
