import { msg } from '../../knowledge/messages.js';
import { beaker, ch, room, THERMAL, varied } from '../../scenarios/preset-kit.js';
import { SUBSTANCES } from '../../substances/catalog.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_heater_efficiency: Preset = varied(
  {
    id: 'heater-efficiency',
    ask: msg('heater-efficiency-ask'),
    grade: 8,
    topic: THERMAL,
    title: msg('heater-efficiency-title'),
    choices: [ch('all', msg('heater-efficiency-choices')), ch('most', msg('heater-efficiency-choices-2')), ch('half', msg('heater-efficiency-choices-3'))],
    choicesAt: 'end',
    formulas: ['thermal.heat-for-temperature-change', 'thermal.energy-from-power'],
    programs: [{ program: 'ua-nus-2023-kreminskyi', grade: 8, item: 'ЛР № 10', topic: 'Тема 3. Електричні явища', match: 'same', quote: '№ 10. Визначення ККД електричного нагрівника.' }, { program: 'ua-nus-2023-holovko', grade: 8, topic: 'Тема 1. Теплові явища', match: 'same', quote: 'визначення: питомої теплоємності твердого тіла; ККД нагрівника' }],
    asides: [msg('heater-efficiency-aside-rumford')],
    expect: 'reached',
  },
  {
    // No more than the beaker (250 ml) takes with the heater in it.
    controls: [{ id: 'water', label: msg('preset-water-controls-label-2'), kind: 'number', unit: 'g', min: 100, max: 200, step: 50, value: 200 }],
    build: (v) => {
      const g = Number(v['water']);
      return {
        question: msg('heater-efficiency-build-question-5', { g: String(g) }),
        params: { ...room, ...beaker, liters: g / SUBSTANCES.water.liquid.density.value, action: 'heat-to', target: 60, substance: 'water', startTemp: 20, heater: { id: 'immersion-heater', rating: 500, knob: 1 } },
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'heater-efficiency', presets: [preset_heater_efficiency] });
