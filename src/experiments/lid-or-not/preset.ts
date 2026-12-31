import { msg } from '../../knowledge/messages.js';
import { celsiusText, ch, litresText, pot, THERMAL, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_lid_or_not: Preset = varied(
  {
    id: 'lid-or-not',
    grade: 8,
    topic: THERMAL,
    title: msg('lid-or-not-title'),
    // Two real runs side by side: the second starts afresh (cold pot, fresh water) — only the lid differs.
    choices: [ch('lid', msg('lid-or-not-choices')), ch('no-lid', msg('lid-or-not-choices-2')), ch('equal', msg('preset-choice-equal'))],
    formulas: ['thermal.heat-for-temperature-change', 'thermal.latent-heat'],
    quoteHas: 'пароутвор',
    asides: [msg('lid-or-not-aside-papin')],
    expect: 'reached',
    // (So much water that the hob never brings it to the boil: with the lid, or at least without it.)
    alsoExpect: ['stalls'],
  },
  {
    // How much water and how warm: any amount (the pot is chosen to hold it), any start while it is liquid water.
    controls: [
      { id: 'water', label: msg('lid-or-not-water'), kind: 'number', unit: 'L', min: 0.001, max: 100, step: 0, value: 1 },
      { id: 'from', label: msg('lid-or-not-from'), kind: 'number', unit: 'degC', min: 0, max: 99, step: 0, value: 20 },
    ],
    build: (v) => {
      const [water, from] = [Number(v['water']), Number(v['from'])];
      return {
        question: msg('lid-or-not-question-of', { water: litresText(water), from: celsiusText(from) }),
        params: { ...vesselFor(pot, water), roomTemp: 20, lid: true, action: 'boil', substance: 'water', startTemp: from, heater: { id: 'gas-hob', rating: 1500, knob: 1 } },
        plan: [
          { kind: 'fresh', lid: false, label: msg('lid-or-not-plan-label') },
          { kind: 'operation', action: 'boil', heater: { id: 'gas-hob', rating: 1500, knob: 1 } },
        ],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'lid-or-not', presets: [preset_lid_or_not] });
