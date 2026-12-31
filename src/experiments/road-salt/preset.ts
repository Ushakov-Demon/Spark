import { msg } from '../../knowledge/messages.js';
import { beaker, ch, room, THERMAL } from '../../scenarios/preset-kit.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_road_salt: Preset = {
  ask: msg('road-salt-ask'),
  id: 'road-salt',
  grade: 8,
  topic: THERMAL,
  title: msg('road-salt-title'),
  question: msg('road-salt-question'),
  params: { ...room, ...beaker, action: 'freeze', substance: 'sea-water', startTemp: 20, cooler: { id: 'freezer', setpoint: -18 } },
  choices: [ch('yes', msg('road-salt-choices')), ch('partly', msg('road-salt-choices-2')), ch('no', msg('road-salt-choices-3'))],
  formulas: ['thermal.latent-heat'],
  programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 2. Досліджуємо хімічні реакції в розчинах', match: 'same', quote: 'Дослідження зміни температури кипіння (плавлення / замерзання) розчинів порівняно з розчинником залежно від умісту в розчині неелектролітів / електролітів різного типу.' }],
  quoteHas: 'плавлен',
  asides: [msg('road-salt-aside-new-hampshire')],
  expect: 'impossible',
};

export const card = defineVesselCard({ kind: 'road-salt', presets: [preset_road_salt] });
