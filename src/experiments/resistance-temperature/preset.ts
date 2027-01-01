import { msg } from '../../knowledge/messages.js';
import { beaker, celsiusText, ch, MEDIA, room, varied } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_resistance_temperature: Preset = varied(
  {
    id: 'resistance-temperature',
    ask: msg('resistance-temperature-ask'),
    grade: 9,
    topic: MEDIA,
    title: msg('resistance-temperature-title'),
    // The first reading at room temperature; the heater goes in with the first heating.
    guided: true,
    choices: [ch('grows', msg('resistance-temperature-choices')), ch('falls', msg('resistance-temperature-choices-2')), ch('same', msg('preset-heat-of-solution-list-choices-4'))],
    choicesAt: 'end',
    answerOnBoard: ['alphaT:'],
    board: 'measurements',
    formulas: ['electrical.resistance-temperature', 'electrical.temperature-coefficient'],
    programs: [{ program: 'ua-nus-2023-kreminskyi', grade: 9, item: 'ЛР № 1', topic: 'Тема 1. Електричний струм у різних середовищах', match: 'same', quote: '№ 1. Дослідження залежності електричного опору провідника від температури.' }],
    asides: [msg('resistance-temperature-aside-siemens')],
    expect: 'reached',
  },
  {
    // Heat to any temperature the water can take: three equal heatings from the room's 20 °C.
    controls: [{ id: 'top', label: msg('resistance-temperature-top'), kind: 'number', unit: 'degC', min: 21, max: 100, step: 0, value: 80 }],
    build: (v) => {
      const top = Number(v['top']);
      const targets = [1, 2, 3].map((k) => Math.round((20 + ((top - 20) * k) / 3) * 10) / 10);
      return {
        question: msg('resistance-temperature-question-of', { from: celsiusText(20), to: celsiusText(top) }),
        // The first reading at room temperature; the heater goes in with the first heating.
        params: { ...room, ...beaker, action: 'settle', substance: 'water', startTemp: 20 },
        plan: [
          { kind: 'bench', command: { type: 'lab.ohm' } },
          ...targets.flatMap((target) => [
            { kind: 'operation', action: 'heat-to', target, heater: { id: 'immersion-heater', rating: 500, knob: 1 } } as const,
            { kind: 'bench', command: { type: 'lab.ohm' } } as const,
          ]),
        ],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'resistance-temperature', presets: [preset_resistance_temperature] });
