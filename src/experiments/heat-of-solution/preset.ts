import { COMPONENTS } from '../../components/index.js';
import { msg } from '../../knowledge/messages.js';
import { beaker, ch, litresText, massText, room, SOLUTIONS, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_heat_of_solution: Preset = varied(
  {
    id: 'heat-of-solution',
    grade: 9,
    topic: SOLUTIONS,
    title: msg('heat-of-solution-title'),
    guided: true,
    choices: [ch('both-cold', msg('heat-of-solution-choices')), ch('cold-hot', msg('heat-of-solution-choices-2')), ch('both-hot', msg('heat-of-solution-choices-3')), ch('same', msg('preset-heat-of-solution-list-choices-4'))],
    formulas: ['thermal.heat-of-solution'],
    programs: [
      { program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 1. Досліджуємо розчинність речовин і розчини', match: 'same', quote: 'Дослідження виділення або поглинання теплоти розчину під час розчинення.' },
      { program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 1. Досліджуємо розчинність речовин і розчини', match: 'related', quote: 'Моделювання: виготовлення хімічних обігрівачів або охолоджувачів для побутового застосування з використанням процесів розчинення / кристалізації.' },
    ],
    asides: [msg('heat-of-solution-aside-fahrenheit-zero')],
    expect: 'reached',
  },
  {
    // Any water and any amounts of the two salts (the beaker is chosen to hold the water and the crystals).
    controls: [
      { id: 'water', label: msg('heat-of-solution-water'), kind: 'number', unit: 'mL', min: 1, max: 100000, step: 0, value: 100 },
      { id: 'cold', label: msg('heat-of-solution-cold'), kind: 'number', unit: 'g', min: 0.1, max: 10000, step: 0, value: 20 },
      { id: 'hot', label: msg('heat-of-solution-hot'), kind: 'number', unit: 'g', min: 0.1, max: 10000, step: 0, value: 10 },
    ],
    build: (v) => {
      const [water, cold, hot] = [Number(v['water']) / 1000, Number(v['cold']) / 1000, Number(v['hot']) / 1000];
      const solid = (id: 'ammonium-chloride' | 'sodium-hydroxide', kg: number) => (kg / COMPONENTS[id].phases.solid!.density!.value) * 1000;
      const glass = vesselFor(beaker, water + Math.max(solid('ammonium-chloride', cold), solid('sodium-hydroxide', hot)));
      return {
        question: msg('heat-of-solution-question-of', { water: litresText(water), cold: massText(cold * 1000), hot: massText(hot * 1000) }),
        params: { ...room, ...glass, liters: water, action: 'settle', substance: 'water', startTemp: 20 },
        plan: [
          { kind: 'add', substance: 'ammonium-chloride', mass: cold, temperature: 20 },
          { kind: 'operation', action: 'settle', speed: 10, label: msg('heat-of-solution-plan-label') },
          { kind: 'fresh', label: msg('heat-of-solution-plan-label-2', { water: litresText(water) }) },
          { kind: 'add', substance: 'caustic-soda', mass: hot, temperature: 20 },
          { kind: 'operation', action: 'settle', speed: 10, label: msg('heat-of-solution-plan-label') },
        ],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'heat-of-solution', presets: [preset_heat_of_solution] });
