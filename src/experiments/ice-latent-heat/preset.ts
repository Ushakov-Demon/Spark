import { msg } from '../../knowledge/messages.js';
import { THERMAL, celsiusText, ch, massText, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

/** The calorimeter of the lab, its lid on: the heat stays in. */
const CALORIMETER = { vessel: 'calorimeter', size: 0.25, material: 'aluminium', lid: true } as const;

export const preset_ice_latent_heat: Preset = varied(
  {
    ask: msg('ice-latent-heat-ask'),
    id: 'ice-latent-heat',
    grade: 8,
    topic: THERMAL,
    title: msg('ice-latent-heat-title'),
    choices: [ch('table', msg('ice-latent-heat-choices')), ch('less', msg('ice-latent-heat-choices-2')), ch('more', msg('ice-latent-heat-choices-3'))],
    formulas: ['thermal.latent-heat', 'thermal.heat-for-temperature-change'],
    quoteHas: 'плавлен',
    programs: [{ program: 'ua-nus-2023-holovko', grade: 8, topic: 'Тема 1. Теплові явища', match: 'related', quote: 'зміни агрегатних станів внаслідок поглинання / виділення тепла' }, { program: 'ua-nus-2023-kreminskyi', grade: 8, item: 'ЛР № 5', topic: 'Тема 2. Внутрішня енергія. Теплові явища', match: 'same', quote: '№ 5. Вимірювання питомої теплоти плавлення льоду.' }],
    asides: [msg('ice-latent-heat-aside-ice-king')],
    expect: 'reached',
  },
  {
    // Any warm water and any ice; the ice no colder than −50 °C — below, its heat capacity is far from the one the model
    // keeps — and below 0 °C (the model holds ice only below its melting point).
    controls: [
      { id: 'water', label: msg('ice-latent-heat-water'), kind: 'number', unit: 'g', min: 1, max: 100000, step: 0, value: 150 },
      { id: 'warm', label: msg('ice-latent-heat-warm'), kind: 'number', unit: 'degC', min: 0, max: 99, step: 0, value: 45 },
      { id: 'ice', label: msg('ice-latent-heat-ice'), kind: 'number', unit: 'g', min: 0.1, max: 100000, step: 0, value: 20 },
      { id: 'cold', label: msg('ice-latent-heat-cold'), kind: 'number', unit: 'degC', min: -50, max: -0.1, step: 0, value: -1 },
    ],
    build: (v) => {
      const [water, warm, ice, cold] = [Number(v['water']), Number(v['warm']), Number(v['ice']), Number(v['cold'])];
      // Water ≈ 1 g per mL; the ice takes about a tenth more room.
      const room = water / 1000 + (ice * 1.1) / 1000;
      return {
        question: msg('ice-latent-heat-question-of', { water: massText(water), warm: celsiusText(warm), ice: massText(ice), cold: celsiusText(cold) }),
        params: { roomTemp: 20, ...vesselFor(CALORIMETER, room), liters: water / 1000, action: 'settle', substance: 'water', startTemp: warm },
        plan: [
          { kind: 'add', substance: 'water', mass: ice / 1000, temperature: cold, frozen: true, label: msg('ice-latent-heat-plan-label') },
          { kind: 'operation', action: 'settle', label: msg('ice-latent-heat-plan-label-2') },
        ],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'ice-latent-heat', presets: [preset_ice_latent_heat] });
