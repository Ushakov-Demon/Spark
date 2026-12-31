import { msg } from '../../knowledge/messages.js';
import { beaker, ch, room, THERMAL, varied } from '../../scenarios/preset-kit.js';
import { SUBSTANCES } from '../../substances/catalog.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_specific_heat_water: Preset = varied(
  {
    ask: msg('specific-heat-water-ask'),
    id: 'specific-heat-water',
    grade: 8,
    topic: THERMAL,
    title: msg('specific-heat-water-title'),
    choices: [ch('table', msg('specific-heat-water-choices')), ch('more', msg('specific-heat-water-choices-2')), ch('less', msg('specific-heat-water-choices-3'))],
    formulas: ['thermal.heat-for-temperature-change', 'thermal.energy-from-power'],
    programs: [{ program: 'ua-nus-2023-kreminskyi', grade: 8, item: 'ЛР № 4', topic: 'Тема 2. Внутрішня енергія. Теплові явища', match: 'related', quote: '№ 4. Визначення питомої теплоємності речовини.' }],
    asides: [msg('specific-heat-water-aside-joule-waterfall')],
    expect: 'reached',
  },
  {
    // No more than the beaker (250 ml) takes with the heater in it.
    controls: [{ id: 'water', label: msg('preset-water-controls-label-2'), kind: 'number', unit: 'g', min: 100, max: 200, step: 50, value: 200 }],
    build: (v) => {
      const g = Number(v['water']);
      return {
        question: msg('specific-heat-water-build-question-4', { g: String(g) }),
        params: { ...room, ...beaker, liters: g / SUBSTANCES.water.liquid.density.value, action: 'heat-to', target: 50, substance: 'water', startTemp: 20, heater: { id: 'immersion-heater', rating: 500, knob: 1 } },
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'specific-heat-water', presets: [preset_specific_heat_water] });
