import { msg } from '../../knowledge/messages.js';
import { ch, flameFor, massText, room, THERMAL, varied, vesselFor } from '../../scenarios/preset-kit.js';
import { SUBSTANCES } from '../../substances/catalog.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

/** The lab's porcelain crucible. */
const CRUCIBLE = { vessel: 'crucible', size: 0.03, material: 'porcelain' } as const;

export const preset_melt_tin: Preset = varied(
  {
    id: 'melt-tin',
    grade: 8,
    topic: THERMAL,
    title: msg('melt-tin-title'),
    choices: [ch('stays', msg('melt-tin-choices')), ch('rises', msg('melt-tin-choices-2')), ch('falls', msg('melt-tin-choices-3'))],
    formulas: ['thermal.latent-heat', 'thermal.heat-for-temperature-change'],
    programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 7, item: 'Тема 3. Досліджуємо речовини та суміші', match: 'related', quote: 'Визначення фізичних властивостей речовин (пластичність, крихкість / твердість, електропровідність, колір, температура кипіння / плавлення).' }],
    quoteHas: 'плавлен',
    asides: [msg('melt-tin-aside-tin-pest')],
    expect: 'reached',
  },
  {
    // Any amount of tin (the crucible is chosen to hold it).
    controls: [{ id: 'mass', label: msg('melt-tin-mass'), kind: 'number', unit: 'g', min: 0.1, max: 10000, step: 0, value: 50 }],
    build: (v) => {
      const mass = Number(v['mass']);
      const liters = mass / SUBSTANCES.tin.liquid.density.value;
      return {
        question: msg('melt-tin-question-of', { mass: massText(mass), flame: flameFor(CRUCIBLE, liters).id }),
        params: { ...room, ...vesselFor(CRUCIBLE, liters), action: 'melt', substance: 'tin', startTemp: 20, heater: flameFor(CRUCIBLE, liters) },
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'melt-tin', presets: [preset_melt_tin] });
