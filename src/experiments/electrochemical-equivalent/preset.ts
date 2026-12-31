import { msg } from '../../knowledge/messages.js';
import { beaker, ch, MEDIA, room, supply, varied } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_electrochemical_equivalent: Preset = varied(
  {
    id: 'electrochemical-equivalent',
    ask: msg('electrochemical-equivalent-ask'),
    grade: 9,
    topic: MEDIA,
    title: msg('electrochemical-equivalent-title'),
    guided: true,
    choices: [ch('table', msg('electrochemical-equivalent-choices')), ch('more', msg('electrochemical-equivalent-choices-2')), ch('less', msg('electrochemical-equivalent-choices-3'))],
    choicesAt: 'end',
    answerOnBoard: ['kEq:'],
    formulas: ['electrical.faraday-moles', 'electrical.electrochemical-equivalent'],
    programs: [
      { program: 'ua-nus-2023-kreminskyi', grade: 9, item: 'ЛР № 3', topic: 'Тема 1. Електричний струм у різних середовищах', match: 'same', quote: '№ 3. Визначення електрохімічного еквівалента речовини.' },
      { program: 'ua-nus-2023-holovko', grade: 8, topic: 'Тема 2. Електричні явища', match: 'related', quote: 'електричного струму в розчинах електролітів та газах' },
    ],
    asides: [msg('electrochemical-equivalent-aside-ion')],
    expect: 'reached',
  },
  {
    controls: [{ id: 'minutes', label: msg('electrochemical-equivalent-minutes-controls-label'), kind: 'choice', options: [ch('10', msg('electrochemical-equivalent-minutes-controls-options')), ch('20', msg('electrochemical-equivalent-minutes-controls-options-2')), ch('30', msg('electrochemical-equivalent-minutes-controls-options-3'))], value: '20' }],
    build: (v) => {
      const min = Number(v['minutes']);
      const supply = { id: 'bench-supply', knob: 0.4, electrodes: 'copper' } as const;
      return {
        question: msg('electrochemical-equivalent-build-question-7', { min: String(min) }),
        params: { ...room, ...beaker, liters: 0.15, action: 'pass-current', substance: 'water', startTemp: 20, supply, duration: min },
        plan: [
          { kind: 'add', substance: 'copper-sulfate', mass: 0.015, temperature: 20, label: msg('preset-salt-controls-label') },
          { kind: 'bench', command: { type: 'lab.cathode' } },
          { kind: 'operation', action: 'pass-current', supply, duration: min },
          { kind: 'bench', command: { type: 'lab.cathode' } },
        ],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'electrochemical-equivalent', presets: [preset_electrochemical_equivalent] });
