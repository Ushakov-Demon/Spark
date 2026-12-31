import { msg } from '../../knowledge/messages.js';
import { beaker, celsiusText, ch, litresText, room, THERMAL, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_freeze_water: Preset = varied(
  {
    id: 'freeze-water',
    grade: 8,
    topic: THERMAL,
    title: msg('freeze-water-title'),
    choices: [ch('cooling', msg('freeze-water-choices')), ch('freezing', msg('freeze-water-choices-2')), ch('equal', msg('freeze-water-choices-3'))],
    formulas: ['thermal.latent-heat', 'thermal.heat-for-temperature-change'],
    quoteHas: 'плавлен',
    programs: [{ program: 'oxfordaqa-igcse-sciences', item: 'Physics RP 3', match: 'related', quote: 'Cooling curves (P). Investigating the cooling curve of stearic acid.' }],
    asides: [msg('freeze-water-aside-mpemba')],
    expect: 'reached',
    // (So much water that the run ends before it is all ice: the rest is told from the model.)
    alsoExpect: ['will-reach'],
  },
  {
    // Any amount of water, from any warmth it is still liquid at (the beaker is chosen to hold it).
    controls: [
      { id: 'water', label: msg('freeze-water-water'), kind: 'number', unit: 'mL', min: 1, max: 100000, step: 0, value: 200 },
      { id: 'from', label: msg('freeze-water-from'), kind: 'number', unit: 'degC', min: 0, max: 99, step: 0, value: 20 },
    ],
    build: (v) => {
      const [water, from] = [Number(v['water']) / 1000, Number(v['from'])];
      return {
        question: msg('freeze-water-question-of', { water: litresText(water), from: celsiusText(from) }),
        params: { ...room, ...vesselFor(beaker, water), action: 'freeze', substance: 'water', startTemp: from, cooler: { id: 'freezer', setpoint: -18 } },
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'freeze-water', presets: [preset_freeze_water] });
