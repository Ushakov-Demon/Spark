import { msg } from '../../knowledge/messages.js';
import { ch, hotplate, litresText, massText, room, THERMAL, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

/** The steel pot on the hob. */
const POT = { vessel: 'pot', size: 1, material: 'steel' } as const;

export const preset_sea_salt: Preset = varied(
  {
    id: 'sea-salt',
    grade: 8,
    topic: THERMAL,
    title: msg('sea-salt-title'),
    choices: [ch('all', msg('sea-salt-choices')), ch('some', msg('sea-salt-choices-2')), ch('none', msg('sea-salt-choices-3'))],
    formulas: ['thermal.latent-heat'],
    programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 7, item: 'Тема 3. Досліджуємо речовини та суміші', match: 'same', quote: 'Способи й особливості виділення солі й цукру з їх розчинів.' }],
    quoteHas: 'пароутвор',
    asides: [msg('sea-salt-aside-salt-march')],
    expect: 'reached',
    // (So much water that the hob never boils it away.)
    alsoExpect: ['stalls'],
  },
  {
    // Any salt in any water (the pot is chosen to hold it): what dissolves and what stays on the bottom follow from solubility.
    controls: [
      { id: 'salt', label: msg('sea-salt-salt'), kind: 'number', unit: 'g', min: 0.1, max: 10000, step: 0, value: 18 },
      { id: 'water', label: msg('sea-salt-water'), kind: 'number', unit: 'L', min: 0.001, max: 100, step: 0, value: 0.5 },
    ],
    build: (v) => {
      const [salt, water] = [Number(v['salt']), Number(v['water'])];
      return {
        question: msg('sea-salt-question-of', { salt: massText(salt), water: litresText(water) }),
        params: { ...room, ...vesselFor(POT, water), action: 'boil', substance: 'water', startTemp: 20, heater: hotplate },
        plan: [
          { kind: 'add', substance: 'table-salt', mass: salt / 1000, temperature: 20 },
          { kind: 'operation', action: 'evaporate', heater: hotplate },
        ],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'sea-salt', presets: [preset_sea_salt] });
