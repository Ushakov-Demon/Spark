import type { Locale } from '../../knowledge/i18n.js';
import { form, msg } from '../../knowledge/messages.js';
import { ch, METALS_FOR_HEAT, THERMAL, varied } from '../../scenarios/preset-kit.js';
import { type SubstanceId, SUBSTANCES } from '../../substances/catalog.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_specific_heat_metal: Preset = varied(
  {
    ask: msg('specific-heat-metal-ask'),
    id: 'specific-heat-metal',
    grade: 8,
    topic: THERMAL,
    title: msg('specific-heat-metal-title'),
    formulas: ['thermal.heat-for-temperature-change', 'thermal.specific-heat-by-balance'],
    quoteHas: 'баланс',
    programs: [{ program: 'ua-nus-2023-holovko', grade: 8, topic: 'Тема 1. Теплові явища', match: 'same', quote: 'визначення: питомої теплоємності твердого тіла' }, { program: 'ua-nus-2023-kreminskyi', grade: 8, item: 'ЛР № 4', topic: 'Тема 2. Внутрішня енергія. Теплові явища', match: 'same', quote: '№ 4. Визначення питомої теплоємності речовини.' }],
    asides: [msg('specific-heat-metal-aside-guinea-pig')],
    expect: 'reached',
  },
  {
    controls: [
      { id: 'metal', label: msg('specific-heat-metal-metal-controls-label'), kind: 'choice', options: METALS_FOR_HEAT, value: 'aluminium' },
      { id: 'mass', label: msg('specific-heat-metal-mass-controls-label'), kind: 'number', unit: 'g', min: 50, max: 200, step: 10, value: 100 },
      { id: 'water', label: msg('preset-water-controls-label'), kind: 'number', unit: 'mL', min: 100, max: 200, step: 10, value: 150 },
    ],
    build: (v) => {
      const metal = SUBSTANCES[v['metal'] as SubstanceId];
      const [mass, water] = [Number(v['mass']), Number(v['water'])];
      const c = Math.round(metal.liquid.specificHeat.value / 10) * 10;
      const gen = (l: 'uk' | 'en') => form(metal.name, 'genitive')[l].toLowerCase();
      return {
        question: msg('specific-heat-metal-build-question-2', { value: (l: Locale) => gen(l), mass: String(mass), water: String(water) }),
        params: { roomTemp: 20, lid: true, vessel: 'calorimeter', size: 0.25, material: 'aluminium', liters: water / 1000, action: 'settle', substance: 'water', startTemp: 20 },
        setup: [{ kind: 'add', substance: metal.id as SubstanceId, mass: mass / 1000, temperature: 100 }],
        choices: [ch('table', msg('specific-heat-metal-build-choices-4', { c: String(c) })), ch('less', msg('specific-heat-metal-build-choices-5')), ch('more', msg('specific-heat-metal-build-choices-6'))],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'specific-heat-metal', presets: [preset_specific_heat_metal] });
