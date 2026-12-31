import { msg } from '../../knowledge/messages.js';
import { beaker, ch, room, SOLUTIONS } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_heat_of_solution: Preset = {
  id: 'heat-of-solution',
  grade: 9,
  topic: SOLUTIONS,
  title: msg('heat-of-solution-title'),
  question: msg('heat-of-solution-question'),
  params: { ...room, ...beaker, liters: 0.1, action: 'settle', substance: 'water', startTemp: 20 },
  guided: true,
  plan: [
    { kind: 'add', substance: 'ammonium-chloride', mass: 0.02, temperature: 20 },
    { kind: 'operation', action: 'settle', speed: 10, label: msg('heat-of-solution-plan-label') },
    { kind: 'fresh', label: msg('heat-of-solution-plan-label-2') },
    { kind: 'add', substance: 'caustic-soda', mass: 0.01, temperature: 20 },
    { kind: 'operation', action: 'settle', speed: 10, label: msg('heat-of-solution-plan-label') },
  ],
  choices: [ch('both-cold', msg('heat-of-solution-choices')), ch('cold-hot', msg('heat-of-solution-choices-2')), ch('both-hot', msg('heat-of-solution-choices-3')), ch('same', msg('preset-heat-of-solution-list-choices-4'))],
  formulas: ['thermal.heat-of-solution'],
  programs: [
    { program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 1. Досліджуємо розчинність речовин і розчини', match: 'same', quote: 'Дослідження виділення або поглинання теплоти розчину під час розчинення.' },
    { program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 1. Досліджуємо розчинність речовин і розчини', match: 'related', quote: 'Моделювання: виготовлення хімічних обігрівачів або охолоджувачів для побутового застосування з використанням процесів розчинення / кристалізації.' },
  ],
  asides: [msg('heat-of-solution-aside-fahrenheit-zero')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'heat-of-solution', presets: [preset_heat_of_solution] });
