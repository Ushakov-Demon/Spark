import { COMPONENTS } from '../../components/index.js';
import { msg } from '../../knowledge/messages.js';
import { ch, flameFor, litresText, massText, room, SOLUTIONS, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

/** The glass test tube over the flame. */
const TUBE = { vessel: 'test-tube', size: 0.02, material: 'glass' } as const;

export const preset_supersaturated: Preset = varied(
  {
    ask: msg('supersaturated-ask'),
    id: 'supersaturated',
    grade: 9,
    topic: SOLUTIONS,
    title: msg('supersaturated-title'),
    choices: [
      ch('on-cooling', msg('supersaturated-choices')),
      ch('warm', msg('supersaturated-choices-2')),
      ch('cold', msg('supersaturated-choices-3')),
      ch('nothing', msg('supersaturated-choices-4')),
    ],
    formulas: ['thermal.heat-of-solution', 'thermal.crystals-on-cooling'],
    programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 1. Досліджуємо розчинність речовин і розчини', match: 'same', quote: 'Виготовлення та дослідження пересичених розчинів.' }],
    asides: [msg('supersaturated-aside-hand-warmer')],
    expect: 'reached',
    // (So much water that the flame never brings it to 70 °C.)
    alsoExpect: ['stalls'],
  },
  {
    // Any salt in any water (the tube is chosen to hold both): whether it all dissolves at 70 °C and comes out on cooling follows from solubility.
    controls: [
      { id: 'acetate', label: msg('supersaturated-acetate'), kind: 'number', unit: 'g', min: 0.1, max: 10000, step: 0, value: 20 },
      { id: 'water', label: msg('supersaturated-water'), kind: 'number', unit: 'mL', min: 0.1, max: 100000, step: 0, value: 4 },
    ],
    build: (v) => {
      const [acetate, water] = [Number(v['acetate']) / 1000, Number(v['water']) / 1000];
      const liters = water + (acetate / COMPONENTS['sodium-acetate'].phases.solid!.density!.value) * 1000;
      const flame = flameFor(TUBE, liters);
      return {
        question: msg('supersaturated-question-of', { acetate: massText(acetate * 1000), water: litresText(water), flame: flame.id }),
        params: { ...room, ...vesselFor(TUBE, liters), liters: water, action: 'heat-to', target: 70, substance: 'water', startTemp: 20, heater: flame },
        setup: [{ kind: 'add', substance: 'sodium-acetate', mass: acetate, temperature: 20 }],
        plan: [
          { kind: 'operation', action: 'cool-to', target: 22, label: msg('supersaturated-plan-label') },
          { kind: 'add', substance: 'sodium-acetate', mass: 0.0002, temperature: 20, label: msg('supersaturated-plan-label-2') },
          { kind: 'operation', action: 'settle', label: msg('supersaturated-plan-label-3') },
        ],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'supersaturated', presets: [preset_supersaturated] });
