import { COMPONENTS } from '../../components/index.js';
import { SUBSTANCES } from '../../substances/catalog.js';
import { msg } from '../../knowledge/messages.js';
import { beaker, ch, massText, PRESSURE, room, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_archimedes_salt: Preset = varied(
  {
    id: 'archimedes-salt',
    grade: 7,
    topic: PRESSURE,
    title: msg('archimedes-salt-title'),
    guided: true,
    choices: [ch('fresh', msg('archimedes-salt-choices')), ch('salt', msg('archimedes-salt-choices-2')), ch('same', msg('archimedes-salt-choices-3'))],
    asides: [msg('archimedes-salt-aside-plimsoll')],
    formulas: ['mechanics.buoyant-by-weighing', 'mechanics.buoyant-force', 'mechanics.weight'],
    quoteHas: 'Архімеда',
    programs: [{ program: 'ua-nus-2023-kreminskyi', grade: 7, item: 'ЛР № 9', topic: 'Тема 3. Взаємодія тіл. Сили в природі', match: 'related', quote: '№ 9. Гідростатичне зважування тіла.', textbook: { source: 'ua-textbook-2024-bariakhtar-physics-7', at: '§ 34, лабораторна робота № 9, с. 243' } }],
    expect: 'reached',
  },
  {
    // Any block of aluminium and any amount of salt. Twice the block's volume of water covers it in a beaker about as wide
    // as the block (an estimate); the beaker is chosen to hold both, and what does not dissolve lies on the bottom.
    controls: [
      { id: 'mass', label: msg('archimedes-salt-mass'), kind: 'number', unit: 'g', min: 1, max: 100000, step: 0, value: 250 },
      { id: 'salt', label: msg('archimedes-salt-salt'), kind: 'number', unit: 'g', min: 0.1, max: 10000, step: 0, value: 40 },
    ],
    build: (v) => {
      const mass = Number(v['mass']) / 1000;
      const salt = Number(v['salt']) / 1000;
      const body = mass / SUBSTANCES.aluminium.liquid.density.value;
      const liters = Math.max(0.15, 2 * body * 1000);
      const space = liters + body * 1000 + salt / COMPONENTS['sodium-chloride'].phases.solid!.density!.value;
      return {
        question: msg('archimedes-salt-question-of', { mass: massText(mass * 1000), salt: massText(salt * 1000) }),
        params: { ...room, ...vesselFor({ ...beaker, size: 0.5 }, space), liters, action: 'settle', substance: 'water', startTemp: 20 },
        plan: [
          { kind: 'hang', substance: 'aluminium', mass, into: 'air' },
          { kind: 'hang', substance: 'aluminium', mass, into: 'liquid' },
          { kind: 'add', substance: 'table-salt', mass: salt, temperature: 20 },
          { kind: 'hang', substance: 'aluminium', mass, into: 'liquid' },
        ],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'archimedes-salt', presets: [preset_archimedes_salt] });
