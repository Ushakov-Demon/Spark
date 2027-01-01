import { COMPONENTS } from '../../components/index.js';
import { msg } from '../../knowledge/messages.js';
import { beaker, ch, ELECTRIC, litresText, massText, room, supply, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_does_water_conduct: Preset = varied(
  {
    ask: msg('does-water-conduct-ask'),
    id: 'does-water-conduct',
    grade: 8,
    topic: ELECTRIC,
    title: msg('does-water-conduct-title'),
    choices: [ch('well', msg('does-water-conduct-choices')), ch('barely', msg('does-water-conduct-choices-2')), ch('never', msg('does-water-conduct-choices-3'))],
    formulas: ['electrical.cell-resistance', 'electrical.cell-current'],
    programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 2. Досліджуємо хімічні реакції в розчинах', match: 'same', quote: 'Дослідження електропровідності розчинів електролітів і неелектролітів.' }],
    asides: [msg('does-water-conduct-aside-arrhenius')],
    expect: 'reached',
  },
  {
    // Any water, any pinch of salt (what does not dissolve lies on the bottom).
    controls: [
      { id: 'water', label: msg('does-water-conduct-water'), kind: 'number', unit: 'mL', min: 10, max: 100000, step: 0, value: 200 },
      { id: 'salt', label: msg('does-water-conduct-salt'), kind: 'number', unit: 'g', min: 0.001, max: 10000, step: 0, value: 7 },
    ],
    build: (v) => {
      const liters = Number(v['water']) / 1000;
      const salt = Number(v['salt']);
      const space = liters + salt / 1000 / COMPONENTS['sodium-chloride'].phases.solid!.density!.value;
      return {
        question: msg('does-water-conduct-question-of', { water: litresText(liters), salt: massText(salt) }),
        params: { ...room, ...vesselFor(beaker, space), liters, action: 'pass-current', substance: 'water', startTemp: 20, supply: supply(0.4), duration: 5 },
        plan: [
          { kind: 'add', substance: 'table-salt', mass: salt / 1000, temperature: 20 },
          { kind: 'operation', action: 'pass-current', supply: supply(0.4), duration: 5 },
        ],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'does-water-conduct', presets: [preset_does_water_conduct] });
