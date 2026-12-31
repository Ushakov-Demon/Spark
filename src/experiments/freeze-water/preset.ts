import { msg } from '../../knowledge/messages.js';
import { beaker, ch, room, THERMAL } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_freeze_water: Preset = {
  id: 'freeze-water',
  grade: 8,
  topic: THERMAL,
  title: msg('freeze-water-title'),
  question: msg('freeze-water-question'),
  params: { ...room, ...beaker, action: 'freeze', substance: 'water', startTemp: 20, cooler: { id: 'freezer', setpoint: -18 } },
  choices: [ch('cooling', msg('freeze-water-choices')), ch('freezing', msg('freeze-water-choices-2')), ch('equal', msg('freeze-water-choices-3'))],
  formulas: ['thermal.latent-heat', 'thermal.heat-for-temperature-change'],
  quoteHas: 'плавлен',
  programs: [{ program: 'oxfordaqa-igcse-sciences', item: 'Physics RP 3', match: 'related', quote: 'Cooling curves (P). Investigating the cooling curve of stearic acid.' }],
  asides: [msg('freeze-water-aside-mpemba')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'freeze-water', presets: [preset_freeze_water] });
