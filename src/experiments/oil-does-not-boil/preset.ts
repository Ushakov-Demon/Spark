import { msg } from '../../knowledge/messages.js';
import { celsiusText, ch, FUN, hotplate, litresText, room, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

/** The steel pot on the hob. */
const POT = { vessel: 'pot', size: 1, material: 'steel' } as const;

export const preset_oil_does_not_boil: Preset = varied(
  {
    ask: msg('oil-does-not-boil-ask'),
    id: 'oil-does-not-boil',
    grade: null,
    topic: FUN,
    title: msg('oil-does-not-boil-title'),
    choices: [ch('boils', msg('oil-does-not-boil-choices')), ch('smokes', msg('oil-does-not-boil-choices-2'))],
    formulas: ['thermal.heat-for-temperature-change'],
    asides: [msg('oil-does-not-boil-aside-franklin')],
    expect: 'decomposes',
    // (So much oil that the hob never brings it to smoking.)
    alsoExpect: ['stalls'],
  },
  {
    // Any amount of oil (the pot is chosen to hold it), any start below the temperature at which it smokes.
    controls: [
      { id: 'oil', label: msg('oil-does-not-boil-oil'), kind: 'number', unit: 'L', min: 0.001, max: 100, step: 0, value: 0.3 },
      { id: 'from', label: msg('oil-does-not-boil-from'), kind: 'number', unit: 'degC', min: 0, max: 231, step: 0, value: 20 },
    ],
    build: (v) => {
      const [oil, from] = [Number(v['oil']), Number(v['from'])];
      return {
        question: msg('oil-does-not-boil-question-of', { oil: litresText(oil), from: celsiusText(from) }),
        params: { ...room, ...vesselFor(POT, oil), action: 'boil', substance: 'sunflower-oil', startTemp: from, heater: hotplate },
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'oil-does-not-boil', presets: [preset_oil_does_not_boil] });
