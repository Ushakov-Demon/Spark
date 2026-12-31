import { msg } from '../../knowledge/messages.js';
import { COMPONENTS } from '../../components/index.js';
import { celsiusText, ch, litresText, massText, THERMAL, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

/** The calorimeter of the lab, its lid on: the heat stays in, the comparison is about the metals. */
const CALORIMETER = { vessel: 'calorimeter', size: 0.25, material: 'aluminium', lid: true } as const;

export const preset_which_metal: Preset = varied(
  {
    ask: msg('which-metal-ask'),
    id: 'which-metal',
    grade: 8,
    topic: THERMAL,
    title: msg('which-metal-title'),
    choices: [ch('al', msg('which-metal-choices')), ch('cu', msg('which-metal-choices-2')), ch('same', msg('which-metal-choices-3'))],
    formulas: ['thermal.heat-for-temperature-change', 'thermal.equilibrium-temperature'],
    quoteHas: 'баланс',
    programs: [{ program: 'ua-nus-2023-kreminskyi', grade: 8, item: 'ЛР № 4', topic: 'Тема 2. Внутрішня енергія. Теплові явища', match: 'related', quote: '№ 4. Визначення питомої теплоємності речовини.' }],
    asides: [msg('which-metal-aside-dulong-petit')],
    expect: 'reached',
  },
  {
    // The block's mass and the water: any amounts (the calorimeter is chosen to hold both), the water still liquid.
    controls: [
      { id: 'mass', label: msg('which-metal-mass'), kind: 'number', unit: 'g', min: 0.1, max: 10000, step: 0, value: 100 },
      { id: 'water', label: msg('which-metal-water'), kind: 'number', unit: 'mL', min: 1, max: 100000, step: 0, value: 150 },
      { id: 'from', label: msg('which-metal-from'), kind: 'number', unit: 'degC', min: 0, max: 99, step: 0, value: 20 },
    ],
    build: (v) => {
      const [mass, water, from] = [Number(v['mass']), Number(v['water']) / 1000, Number(v['from'])];
      // Room for the block too: its volume from aluminium's density (the lighter of the two, so the larger).
      const block = mass / 1000 / COMPONENTS.aluminium.phases.solid!.density!.value * 1000;
      return {
        question: msg('which-metal-question-of', { mass: massText(mass), water: litresText(water), from: celsiusText(from) }),
        params: { roomTemp: 20, ...vesselFor(CALORIMETER, water + block), liters: water, action: 'settle', substance: 'water', startTemp: from },
        setup: [{ kind: 'add', substance: 'aluminium', mass: mass / 1000, temperature: 100 }],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'which-metal', presets: [preset_which_metal] });
