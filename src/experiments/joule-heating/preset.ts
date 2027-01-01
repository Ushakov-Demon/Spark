import { msg } from '../../knowledge/messages.js';
import { beaker, ch, ELECTRIC, litresText, minutesText, room, supply, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_joule_heating: Preset = varied(
  {
    id: 'joule-heating',
    grade: 8,
    topic: ELECTRIC,
    title: msg('joule-heating-title'),
    choices: [ch('few', msg('joule-heating-choices')), ch('tens', msg('joule-heating-choices-2')), ch('boils', msg('joule-heating-choices-3'))],
    formulas: ['electrical.joule-power', 'electrical.cell-current'],
    asides: [msg('joule-heating-aside-joule-water')],
    expect: 'reached',
  },
  {
    // Any amount of sea water, any time (the beaker is chosen to hold the water; the electrodes are 5 cm plates, so less than 10 mL does not cover them).
    controls: [
      { id: 'water', label: msg('joule-heating-water'), kind: 'number', unit: 'mL', min: 10, max: 100000, step: 0, value: 200 },
      { id: 'minutes', label: msg('joule-heating-minutes'), kind: 'number', unit: 'min', min: 0.1, max: 600, step: 0, value: 10 },
    ],
    build: (v) => {
      const liters = Number(v['water']) / 1000;
      const min = Number(v['minutes']);
      return {
        question: msg('joule-heating-question-of', { water: litresText(liters), min: minutesText(min) }),
        params: { ...room, ...vesselFor(beaker, liters), liters, action: 'pass-current', substance: 'sea-water', startTemp: 20, supply: supply(1), duration: min },
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'joule-heating', presets: [preset_joule_heating] });
