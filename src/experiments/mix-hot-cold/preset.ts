import { msg } from '../../knowledge/messages.js';
import { beaker, ch, room, THERMAL, varied } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_mix_hot_cold: Preset = varied(
  {
    id: 'mix-hot-cold',
    grade: 8,
    topic: THERMAL,
    title: msg('mix-hot-cold-title'),
    formulas: ['thermal.equilibrium-temperature'],
    quoteHas: 'змішування',
    programs: [{ program: 'ua-nus-2023-holovko', grade: 8, topic: 'Тема 1. Теплові явища', match: 'same', quote: 'теплового балансу за умов змішування води різної температури' }, { program: 'ua-nus-2023-kreminskyi', grade: 8, item: 'ЛР № 3', topic: 'Тема 2. Внутрішня енергія. Теплові явища', match: 'same', quote: '№ 3. Вивчення теплового балансу за умов змішування води різної температури.' }],
    asides: [msg('mix-hot-cold-aside-dewar-flask')],
    expect: 'reached',
  },
  {
    controls: [
      { id: 'cold', label: msg('mix-hot-cold-cold-controls-label-2'), kind: 'number', unit: 'mL', min: 50, max: 120, step: 10, value: 100 },
      { id: 'tCold', label: msg('mix-hot-cold-t-cold-controls-label'), kind: 'number', unit: 'degC', min: 10, max: 30, step: 1, value: 20 },
      { id: 'hot', label: msg('mix-hot-cold-hot-controls-label-2'), kind: 'number', unit: 'g', min: 50, max: 110, step: 10, value: 100 },
      { id: 'tHot', label: msg('mix-hot-cold-t-cold-controls-label'), kind: 'number', unit: 'degC', min: 50, max: 90, step: 1, value: 80 },
    ],
    build: (v) => {
      const [cold, tCold, hot, tHot] = [Number(v['cold']), Number(v['tCold']), Number(v['hot']), Number(v['tHot'])];
      // The heat balance (cold water ≈ 1 g per mL): what the choices name as "exactly".
      const theta = Math.round(((cold * tCold + hot * tHot) / (cold + hot)) * 10) / 10;
      return {
        question: msg('mix-hot-cold-build-question-6', { cold: String(cold), tCold: String(tCold), hot: String(hot), tHot: String(tHot) }),
        params: { ...room, ...beaker, liters: cold / 1000, action: 'settle', substance: 'water', startTemp: tCold },
        setup: [{ kind: 'add', substance: 'water', mass: hot / 1000, temperature: tHot }],
        choices: (['fifty', 'less', 'more'] as const).map((id) => ch(id, msg(`mix-hot-cold-choice-${id}`, { theta }))),
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'mix-hot-cold', presets: [preset_mix_hot_cold] });
