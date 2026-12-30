import { msg } from '../../knowledge/messages.js';
import { COMPONENTS } from '../../components/index.js';
import { ch, PRESSURE, room } from '../../scenarios/preset-kit.js';
import { sandFull, sandToFloatInside, tubeGlass, tubeVolume } from '../../scenarios/test-tube.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_floating_conditions: Preset = {
  id: 'floating-conditions',
  ask: msg('floating-conditions-ask'),
  grade: 7,
  topic: PRESSURE,
  title: msg('floating-conditions-title'),
  question: msg('floating-conditions-question'),
  params: { ...room, vessel: 'cylinder', size: 0.1, material: 'glass', liters: 0.05, action: 'settle', substance: 'water', startTemp: 20 },
  guided: true,
  plan: [
    { kind: 'weigh', scale: 'lab-balance' },
    { kind: 'level' },
    { kind: 'add', substance: 'glass', mass: tubeGlass() + sandFull(), volume: tubeVolume(), temperature: 20, label: msg('floating-conditions-plan-label') },
    { kind: 'weigh', scale: 'lab-balance' },
    { kind: 'level' },
    { kind: 'fresh', label: msg('floating-conditions-plan-label-2') },
    { kind: 'weigh', scale: 'lab-balance' },
    { kind: 'level' },
    // As much sand as makes its mean density that of the water (rounded to a tenth of a gram — a pinch).
    { kind: 'add', substance: 'glass', mass: tubeGlass() + Math.round(sandToFloatInside(COMPONENTS.water.phases.liquid!.density!.value) * 1e4) / 1e4, volume: tubeVolume(), temperature: 20, label: msg('floating-conditions-plan-label-3') },
    { kind: 'weigh', scale: 'lab-balance' },
    { kind: 'level' },
    { kind: 'fresh', label: msg('floating-conditions-plan-label-4') },
    { kind: 'weigh', scale: 'lab-balance' },
    { kind: 'add', substance: 'glass', mass: tubeGlass() + 0.001, volume: tubeVolume(), temperature: 20, label: msg('floating-conditions-plan-label-5') },
    // (No cylinder now: the tube is not all under water, the level would tell only the part that is — its volume is that of run 1.)
    { kind: 'weigh', scale: 'lab-balance' },
  ],
  choices: [
    ch('density', msg('floating-conditions-choices')),
    ch('mass', msg('floating-conditions-choices-2')),
    ch('volume', msg('floating-conditions-choices-3')),
  ],
  choicesAt: 'end',
  // The densities are the answer: chalked in once the conclusion is picked.
  answerOnBoard: ['rho:'],
  asides: [msg('floating-conditions-aside-aaron-manby')],
  formulas: ['mechanics.density', 'mechanics.buoyant-force', 'mechanics.submerged-share'],
  quoteHas: 'плавання',
  programs: [
    { program: 'ua-nus-2023-holovko', grade: 7, topic: 'Тема 3. Тиск твердих тіл, рідин і газів', match: 'same', quote: 'умов плавання тіл' },
    { program: 'ua-nus-2023-kreminskyi', grade: 7, item: 'ЛР № 10', topic: 'Тема 3. Взаємодія тіл. Сили в природі', match: 'same', quote: '№ 10. Перевірка умов плавання тіла.', textbook: { source: 'ua-textbook-2024-bariakhtar-physics-7', at: '§ 35, лабораторна робота № 10, с. 251' } },
  ],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'floating-conditions', presets: [preset_floating_conditions] });
