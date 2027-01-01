import { COMPONENTS } from '../../components/index.js';
import { msg } from '../../knowledge/messages.js';
import { beaker, ch, ELECTRIC, litresText, massText, room, supply, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_copper_sulfate_electrolysis: Preset = varied(
  {
    id: 'copper-sulfate-electrolysis',
    grade: 8,
    topic: ELECTRIC,
    title: msg('copper-sulfate-electrolysis-title'),
    choices: [ch('copper', msg('copper-sulfate-electrolysis-choices')), ch('hydrogen', msg('copper-sulfate-electrolysis-choices-2')), ch('chlorine', msg('copper-sulfate-electrolysis-choices-3'))],
    formulas: ['electrical.faraday-moles'],
    programs: [{ program: 'ua-nus-2023-kreminskyi', grade: 9, item: 'ЛР № 3', topic: 'Тема 1. Електричний струм у різних середовищах', match: 'related', quote: '№ 3. Визначення електрохімічного еквівалента речовини.' }, { program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 2. Досліджуємо хімічні реакції в розчинах', match: 'same', quote: 'Дослідження електропровідності розчинів електролітів і неелектролітів.' }, { program: 'oxfordaqa-igcse-sciences', item: 'Chemistry RP 1', match: 'same', quote: 'Electrolysis (C). Investigating the products formed at the anode and cathode in the electrolysis of copper sulfate solution.' }],
    asides: [msg('copper-sulfate-electrolysis-aside-electroplating')],
    expect: 'reached',
  },
  {
    // Any water, any amount of blue vitriol (above its solubility it stays on the bottom).
    controls: [
      { id: 'water', label: msg('copper-sulfate-electrolysis-water'), kind: 'number', unit: 'mL', min: 10, max: 100000, step: 0, value: 150 },
      { id: 'salt', label: msg('copper-sulfate-electrolysis-salt'), kind: 'number', unit: 'g', min: 0.001, max: 10000, step: 0, value: 15 },
    ],
    build: (v) => {
      const liters = Number(v['water']) / 1000;
      const salt = Number(v['salt']);
      const space = liters + salt / 1000 / COMPONENTS['copper-sulfate'].phases.solid!.density!.value;
      return {
        question: msg('copper-sulfate-electrolysis-question-of', { water: litresText(liters), salt: massText(salt) }),
        params: { ...room, ...vesselFor(beaker, space), liters, action: 'pass-current', substance: 'water', startTemp: 20, supply: { id: 'bench-supply', knob: 0.2, electrodes: 'graphite' }, duration: 10 },
        setup: [{ kind: 'add', substance: 'copper-sulfate', mass: salt / 1000, temperature: 20, label: msg('preset-salt-controls-label') }],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'copper-sulfate-electrolysis', presets: [preset_copper_sulfate_electrolysis] });
