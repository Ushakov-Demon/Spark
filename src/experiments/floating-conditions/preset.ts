import { form, msg } from '../../knowledge/messages.js';
import { ch, PRESSURE, room, varied } from '../../scenarios/preset-kit.js';
import { SUBSTANCES, type SubstanceId } from '../../substances/catalog.js';
import { sandFull, sandToFloatInside, tubeGlass, tubeVolume } from '../../scenarios/test-tube.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

/** The liquids the tube may go into: water, salt ones denser, oil and spirit lighter, glycerol densest. */
const LIQUIDS = ['water', 'sea-water', 'salt-water-20', 'sunflower-oil', 'glycerol', 'ethanol'] as const satisfies readonly SubstanceId[];

export const preset_floating_conditions: Preset = varied(
  {
    id: 'floating-conditions',
    ask: msg('floating-conditions-ask'),
    grade: 7,
    topic: PRESSURE,
    title: msg('floating-conditions-title'),
    guided: true,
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
  },
  {
    // Any liquid of the shelf: the sand for «floats inside» is worked out from its density (in spirit the empty tube sinks too — honestly so).
    controls: [{ id: 'liquid', label: msg('floating-conditions-liquid'), kind: 'choice', value: 'water', options: LIQUIDS.map((id) => ch(id, msg(`floating-conditions-liquid-${id}`))) }],
    build: (v) => {
      const liquid = String(v['liquid']) as (typeof LIQUIDS)[number];
      const name = msg(`floating-conditions-liquid-${liquid}`);
      // As much sand as makes its mean density that of the liquid (rounded to a tenth of a gram — a pinch); and then less:
      // a gram, or in a light liquid (spirit) a tenth of that sand: the third run pours some out, and the tube comes up by more than the cylinder can miss.
      const inside = Math.round(sandToFloatInside(SUBSTANCES[liquid].liquid.density.value) * 1e4) / 1e4;
      const pinch = Math.min(0.001, Math.round((inside / 10) * 1e4) / 1e4);
      return {
        question: msg('floating-conditions-question-of', { into: (l) => form(name, 'acc')[l], with: (l) => form(name, 'ins')[l], of: (l) => form(name, 'gen')[l] }),
        params: { ...room, vessel: 'cylinder', size: 0.1, material: 'glass', liters: 0.05, action: 'settle', substance: liquid, startTemp: 20 },
        plan: [
          { kind: 'weigh', scale: 'lab-balance' },
          { kind: 'level' },
          { kind: 'add', substance: 'glass', mass: tubeGlass() + sandFull(), volume: tubeVolume(), temperature: 20, label: msg('floating-conditions-plan-label') },
          { kind: 'weigh', scale: 'lab-balance' },
          { kind: 'level' },
          { kind: 'fresh', label: msg('floating-conditions-plan-label-2') },
          { kind: 'weigh', scale: 'lab-balance' },
          { kind: 'level' },
          { kind: 'add', substance: 'glass', mass: tubeGlass() + inside, volume: tubeVolume(), temperature: 20, label: msg('floating-conditions-plan-label-3') },
          { kind: 'weigh', scale: 'lab-balance' },
          { kind: 'level' },
          { kind: 'fresh', label: msg('floating-conditions-plan-label-4') },
          { kind: 'weigh', scale: 'lab-balance' },
          { kind: 'add', substance: 'glass', mass: tubeGlass() + pinch, volume: tubeVolume(), temperature: 20, label: msg('floating-conditions-plan-label-5') },
          // (No cylinder now: the tube is not all under the surface, the level would tell only the part that is — its volume is that of run 1.)
          { kind: 'weigh', scale: 'lab-balance' },
        ],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'floating-conditions', presets: [preset_floating_conditions] });
