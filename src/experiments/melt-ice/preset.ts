import { msg } from '../../knowledge/messages.js';
import { beaker, ch, room, THERMAL, varied } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_melt_ice: Preset = varied(
  {
    id: 'melt-ice',
    grade: 8,
    topic: THERMAL,
    title: msg('melt-ice-title'),
    choices: [ch('stays', msg('melt-ice-choices')), ch('rises', msg('melt-ice-choices-2')), ch('falls', msg('melt-ice-choices-3'))],
    formulas: ['thermal.latent-heat'],
    quoteHas: 'плавлен',
    programs: [{ program: 'ua-nus-2023-kreminskyi', grade: 8, item: 'ЛР № 5', topic: 'Тема 2. Внутрішня енергія. Теплові явища', match: 'related', quote: '№ 5. Вимірювання питомої теплоти плавлення льоду.' }],
    asides: [msg('melt-ice-aside-ice-calorimeter')],
    expect: 'reached',
  },
  {
    controls: [{ id: 'cold', label: msg('melt-ice-cold-controls-label'), kind: 'number', unit: 'degC', min: -20, max: -5, step: 5, value: -10 }],
    build: (v) => {
      const t = Number(v['cold']);
      const n = `−${-t}`;
      return {
        question: msg('melt-ice-build-question-3', { n }),
        params: { ...room, ...beaker, action: 'melt', substance: 'water', startTemp: t },
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'melt-ice', presets: [preset_melt_ice] });
