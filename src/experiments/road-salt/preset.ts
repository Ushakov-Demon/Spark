import { msg } from '../../knowledge/messages.js';
import { beaker, ch, litresText, room, THERMAL, varied, vesselFor } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_road_salt: Preset = varied(
  {
    ask: msg('road-salt-ask'),
    id: 'road-salt',
    grade: 8,
    topic: THERMAL,
    title: msg('road-salt-title'),
    choices: [ch('yes', msg('road-salt-choices')), ch('partly', msg('road-salt-choices-2')), ch('no', msg('road-salt-choices-3'))],
    formulas: ['thermal.latent-heat'],
    programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 2. Досліджуємо хімічні реакції в розчинах', match: 'same', quote: 'Дослідження зміни температури кипіння (плавлення / замерзання) розчинів порівняно з розчинником залежно від умісту в розчині неелектролітів / електролітів різного типу.' }],
    quoteHas: 'плавлен',
    asides: [msg('road-salt-aside-new-hampshire')],
    expect: 'impossible',
  },
  {
    // How much water and how salty: the shelf's salt waters (sea water, the 10 % and 20 % solutions).
    controls: [
      { id: 'water', label: msg('road-salt-water'), kind: 'number', unit: 'mL', min: 1, max: 100000, step: 0, value: 200 },
      { id: 'salty', label: msg('road-salt-salty'), kind: 'choice', value: 'sea-water', options: [ch('sea-water', msg('recipe-sea-water')), ch('salt-water-10', msg('recipe-salt-water-10')), ch('salt-water-20', msg('recipe-salt-water-20'))] },
    ],
    build: (v) => {
      const [water, salty] = [Number(v['water']) / 1000, String(v['salty']) as 'sea-water' | 'salt-water-10' | 'salt-water-20'];
      return {
        question: msg('road-salt-question-of', { water: litresText(water), salty }),
        params: { ...room, ...vesselFor(beaker, water), action: 'freeze', substance: salty, startTemp: 20, cooler: { id: 'freezer', setpoint: -18 } },
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'road-salt', presets: [preset_road_salt] });
