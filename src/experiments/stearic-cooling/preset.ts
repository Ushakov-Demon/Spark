import { msg } from '../../knowledge/messages.js';
import { ch, flameFor, massText, room, THERMAL, varied, vesselFor } from '../../scenarios/preset-kit.js';
import { SUBSTANCES } from '../../substances/catalog.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

/** The lab's test tube. */
const TUBE = { vessel: 'test-tube', size: 0.02, material: 'glass' } as const;

export const preset_stearic_cooling: Preset = varied(
  {
    id: 'stearic-cooling',
    grade: 8,
    topic: THERMAL,
    title: msg('stearic-cooling-title'),
    choices: [ch('stays', msg('stearic-cooling-choices')), ch('falls', msg('stearic-cooling-choices-2')), ch('rises', msg('stearic-cooling-choices-3'))],
    formulas: ['thermal.latent-heat'],
    quoteHas: 'плавлен',
    programs: [{ program: 'oxfordaqa-igcse-sciences', item: 'Physics RP 3', match: 'same', quote: 'Cooling curves (P). Investigating the cooling curve of stearic acid.' }],
    asides: [msg('stearic-cooling-aside-chevreul')],
    expect: 'reached',
  },
  {
    // Any amount of stearic acid (the test tube is chosen to hold it).
    controls: [{ id: 'mass', label: msg('stearic-cooling-mass'), kind: 'number', unit: 'g', min: 0.1, max: 10000, step: 0, value: 10 }],
    build: (v) => {
      const mass = Number(v['mass']);
      const liters = mass / SUBSTANCES['stearic-acid'].liquid.density.value;
      return {
        question: msg('stearic-cooling-question-of', { mass: massText(mass), flame: flameFor(TUBE, liters).id }),
        params: { ...room, ...vesselFor(TUBE, liters), action: 'melt', substance: 'stearic-acid', startTemp: 20, heater: flameFor(TUBE, liters) },
        plan: [{ kind: 'operation', action: 'freeze', label: msg('stearic-cooling-plan-label') }],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'stearic-cooling', presets: [preset_stearic_cooling] });
