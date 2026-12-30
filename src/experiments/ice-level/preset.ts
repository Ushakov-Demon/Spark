import { msg } from '../../knowledge/messages.js';
import { ch, PRESSURE, room, varied } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_ice_level: Preset = varied(
  {
    id: 'ice-level',
    grade: 7,
    topic: PRESSURE,
    title: msg('ice-level-title'),
    question: msg('ice-level-question'),
    params: { ...room, vessel: 'cylinder', size: 0.1, material: 'glass', liters: 0.07, action: 'settle', substance: 'water', startTemp: 20 },
    guided: true,
    choices: [ch('up', msg('ice-level-choices')), ch('down', msg('ice-level-choices-2')), ch('same', msg('ice-level-choices-3'))],
    asides: [msg('ice-level-aside-habakkuk')],
    formulas: ['mechanics.submerged-share'],
    quoteHas: 'плавання',
    programs: [{ program: 'ua-nus-2023-kreminskyi', grade: 7, item: 'ЛР № 10', topic: 'Тема 3. Взаємодія тіл. Сили в природі', match: 'related', quote: '№ 10. Перевірка умов плавання тіла.', textbook: { source: 'ua-textbook-2024-bariakhtar-physics-7', at: '§ 35, лабораторна робота № 10, с. 251' } }],
    expect: 'reached',
  },
  {
    // A cube that the 100 ml cylinder with 70 ml of water takes, and whose few millilitres its marks still show.
    controls: [{ id: 'cube', label: msg('ice-level-cube-label'), kind: 'choice', options: [ch('5', msg('ice-level-cube-options')), ch('10', msg('ice-level-cube-options-2')), ch('20', msg('ice-level-cube-options-3'))], value: '10' }],
    build: (v) => ({
      plan: [
        { kind: 'level' },
        { kind: 'add', substance: 'water', mass: Number(v['cube']) / 1000, temperature: -5, frozen: true, label: msg('ice-level-cube-label') },
        { kind: 'level' },
        // Slow enough to watch the cube shrink (the speed can still be raised).
        { kind: 'operation', action: 'settle', speed: 10, label: msg('ice-level-plan-melt') },
        { kind: 'level' },
      ],
    }),
  },
);

export const card = defineVesselCard({ kind: 'ice-level', presets: [preset_ice_level] });
