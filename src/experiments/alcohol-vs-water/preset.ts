import { msg } from '../../knowledge/messages.js';
import { beaker, celsiusText, ch, hotplate, litresText, room, THERMAL, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_alcohol_vs_water: Preset = varied(
  {
    ask: msg('alcohol-vs-water-ask'),
    id: 'alcohol-vs-water',
    grade: 8,
    topic: THERMAL,
    title: msg('alcohol-vs-water-ask'),
    choices: [ch('alcohol', msg('alcohol-vs-water-choices')), ch('water', msg('preset-water-controls-label')), ch('equal', msg('preset-choice-equal'))],
    formulas: ['thermal.heat-for-temperature-change'],
    programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 7, item: 'Тема 3. Досліджуємо речовини та суміші', match: 'related', quote: 'Визначення фізичних властивостей речовин (пластичність, крихкість / твердість, електропровідність, колір, температура кипіння / плавлення).' }],
    predict: true,
    asides: [msg('alcohol-vs-water-aside-aqua-ardens')],
    expect: 'reached',
    // (So much spirit that the hob never brings it to the boil.)
    alsoExpect: ['stalls'],
  },
  {
    // How much spirit and how warm: any amount (the beaker is chosen to hold it), any start while it is still a liquid below boiling.
    controls: [
      { id: 'liquid', label: msg('alcohol-vs-water-liquid'), kind: 'number', unit: 'mL', min: 1, max: 100000, step: 0, value: 200 },
      { id: 'from', label: msg('alcohol-vs-water-from'), kind: 'number', unit: 'degC', min: 0, max: 77, step: 0, value: 20 },
    ],
    build: (v) => {
      const [liquid, from] = [Number(v['liquid']) / 1000, Number(v['from'])];
      return {
        question: msg('alcohol-vs-water-question-of', { liquid: litresText(liquid), from: celsiusText(from) }),
        params: { ...room, ...vesselFor(beaker, liquid), action: 'boil', substance: 'ethanol', startTemp: from, heater: hotplate },
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'alcohol-vs-water', presets: [preset_alcohol_vs_water] });
