import { msg } from '../../knowledge/messages.js';
import { beaker, ch, ELECTRIC, litresText, minutesText, room, supply, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_electrolysis: Preset = varied(
  {
    id: 'electrolysis',
    grade: 8,
    topic: ELECTRIC,
    title: msg('electrolysis-title'),
    choices: [ch('few', msg('electrolysis-choices')), ch('tens', msg('electrolysis-choices-2')), ch('hundreds', msg('electrolysis-choices-3'))],
    formulas: ['electrical.faraday-moles'],
    programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 2. Досліджуємо хімічні реакції в розчинах', match: 'same', quote: 'Дослідження електропровідності розчинів електролітів і неелектролітів.' }, { program: 'oxfordaqa-igcse-sciences', item: 'Chemistry RP 1', match: 'related', quote: 'Electrolysis (C). Investigating the products formed at the anode and cathode in the electrolysis of copper sulfate solution.' }],
    asides: [msg('electrolysis-aside-davy')],
    expect: 'reached',
  },
  {
    // Any amount of the solution, any time.
    controls: [
      { id: 'water', label: msg('electrolysis-water'), kind: 'number', unit: 'mL', min: 10, max: 100000, step: 0, value: 200 },
      { id: 'minutes', label: msg('electrolysis-minutes'), kind: 'number', unit: 'min', min: 0.1, max: 600, step: 0, value: 10 },
    ],
    build: (v) => {
      const liters = Number(v['water']) / 1000;
      const min = Number(v['minutes']);
      return {
        question: msg('electrolysis-question-of', { water: litresText(liters), min: minutesText(min) }),
        params: { ...room, ...vesselFor(beaker, liters), liters, action: 'pass-current', substance: 'salt-water-10', startTemp: 20, supply: supply(0.4), duration: min },
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'electrolysis', presets: [preset_electrolysis] });
