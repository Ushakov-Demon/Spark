import { msg } from '../../knowledge/messages.js';
import { beaker, ch, ELECTRIC, room, supply } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_electrolysis: Preset = {
  id: 'electrolysis',
  grade: 8,
  topic: ELECTRIC,
  title: msg('electrolysis-title'),
  question: msg('electrolysis-question'),
  params: { ...room, ...beaker, action: 'pass-current', substance: 'salt-water-10', startTemp: 20, supply: supply(0.4), duration: 10 },
  choices: [ch('few', msg('electrolysis-choices')), ch('tens', msg('electrolysis-choices-2')), ch('hundreds', msg('electrolysis-choices-3'))],
  formulas: ['electrical.faraday-moles'],
  programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 2. Досліджуємо хімічні реакції в розчинах', match: 'same', quote: 'Дослідження електропровідності розчинів електролітів і неелектролітів.' }, { program: 'oxfordaqa-igcse-sciences', item: 'Chemistry RP 1', match: 'related', quote: 'Electrolysis (C). Investigating the products formed at the anode and cathode in the electrolysis of copper sulfate solution.' }],
  asides: [msg('electrolysis-aside-davy')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'electrolysis', presets: [preset_electrolysis] });
