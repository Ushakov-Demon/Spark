import { msg } from '../../knowledge/messages.js';
import { beaker, ch, ELECTRIC, room, supply } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_copper_sulfate_electrolysis: Preset = {
  id: 'copper-sulfate-electrolysis',
  grade: 8,
  topic: ELECTRIC,
  title: msg('copper-sulfate-electrolysis-title'),
  question: msg('copper-sulfate-electrolysis-question'),
  params: { ...room, ...beaker, liters: 0.15, action: 'pass-current', substance: 'water', startTemp: 20, supply: { id: 'bench-supply', knob: 0.2, electrodes: 'graphite' }, duration: 10 },
  setup: [{ kind: 'add', substance: 'copper-sulfate', mass: 0.015, temperature: 20, label: msg('preset-salt-controls-label') }],
  choices: [ch('copper', msg('copper-sulfate-electrolysis-choices')), ch('hydrogen', msg('copper-sulfate-electrolysis-choices-2')), ch('chlorine', msg('copper-sulfate-electrolysis-choices-3'))],
  formulas: ['electrical.faraday-moles'],
  programs: [{ program: 'ua-nus-2023-kreminskyi', grade: 9, item: 'ЛР № 3', topic: 'Тема 1. Електричний струм у різних середовищах', match: 'related', quote: '№ 3. Визначення електрохімічного еквівалента речовини.' }, { program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 2. Досліджуємо хімічні реакції в розчинах', match: 'same', quote: 'Дослідження електропровідності розчинів електролітів і неелектролітів.' }, { program: 'oxfordaqa-igcse-sciences', item: 'Chemistry RP 1', match: 'same', quote: 'Electrolysis (C). Investigating the products formed at the anode and cathode in the electrolysis of copper sulfate solution.' }],
  asides: [msg('copper-sulfate-electrolysis-aside-electroplating')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'copper-sulfate-electrolysis', presets: [preset_copper_sulfate_electrolysis] });
