import { msg } from '../../knowledge/messages.js';
import { ch, DENSITY_TABLE, INTERACTION, room, varied } from '../../scenarios/preset-kit.js';
import { SUBSTANCES, type SubstanceId } from '../../substances/catalog.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

/** The metals of the density table: the blocks «what metal is it?» may be made of. */
const TABLE_METALS = DENSITY_TABLE.filter((c) => SUBSTANCES[c.id as SubstanceId].category === 'solid.metal');
/** The unknown block, m³: all the same size, so that only its mass tells them apart. */
const MYSTERY_BLOCK_VOLUME = 20.03e-6;

export const preset_mystery_metal: Preset = varied(
  {
  ask: msg('mystery-metal-ask'),
  id: 'mystery-metal',
  grade: 7,
  topic: INTERACTION,
  title: msg('mystery-metal-title'),
  question: msg('mystery-metal-question'),
  params: { ...room, vessel: 'cylinder', size: 0.1, material: 'glass', liters: 0.05, action: 'settle', substance: 'water', startTemp: 20 },
  guided: true,
  choices: DENSITY_TABLE,
  choicesAt: 'end',
  choiceTable: 'density',
  asides: [msg('mystery-metal-aside-platina')],
  formulas: ['mechanics.density'],
  programs: [{ program: 'ua-nus-2023-holovko', grade: 7, topic: 'Тема 2. Взаємодія тіл. Сила', match: 'same', quote: 'Маса тіла. Густина речовини.' }, { program: 'ua-nus-2023-kreminskyi', grade: 7, item: 'ЛР № 5', topic: 'Тема 3. Взаємодія тіл. Сили в природі', match: 'same', quote: '№ 5. Визначення густини речовини (твердих тіл, рідин).', textbook: { source: 'ua-textbook-2024-bariakhtar-physics-7', at: '§ 17, лабораторна робота № 5, с. 122' } }, { program: 'ua-nus-2023-hryhorovych-chemistry', grade: 7, item: 'Тема 1. Хімія. Перші кроки', match: 'related', quote: 'Актуалізація умінь, набутих в адаптаційному циклі на прикладі визначення густини тіла (цвяха, ключа тощо).' }],
  quoteHas: 'густини',
  expect: 'reached',
  },
  {
    // A block of any metal in the table, drawn anew each run. Iron and steel differ by less than the cylinder can
    // show: the answer takes either (see its `alsoCorrect`).
    controls: [{ id: 'metal', label: msg('mystery-metal-metal'), kind: 'choice', hidden: true, value: 'copper', options: TABLE_METALS }],
    build: (v) => ({
      plan: [
        { kind: 'weigh', scale: 'lab-balance' },
        { kind: 'level' },
        { kind: 'add', substance: String(v['metal']) as SubstanceId, mass: Math.round(SUBSTANCES[String(v['metal']) as SubstanceId].liquid.density.value * MYSTERY_BLOCK_VOLUME * 1000) / 1000, temperature: 20, label: msg('mystery-metal-plan-label') },
        { kind: 'weigh', scale: 'lab-balance' },
        { kind: 'level' },
      ],
    }),
  },
);

export const card = defineVesselCard({ kind: 'mystery-metal', presets: [preset_mystery_metal] });
