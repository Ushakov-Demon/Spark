import { msg } from '../../knowledge/messages.js';
import { beaker, ch, room, SOLUTIONS } from '../../scenarios/preset-kit.js';
import { SUBSTANCES } from '../../substances/catalog.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

export const preset_mass_fraction: Preset = {
  id: 'mass-fraction',
  grade: 9,
  topic: SOLUTIONS,
  title: msg('mass-fraction-title'),
  question: msg('mass-fraction-question'),
  params: { ...room, ...beaker, liters: 45 / SUBSTANCES.water.liquid.density.value, action: 'settle', substance: 'water', startTemp: 20 },
  guided: true,
  plan: [
    { kind: 'weigh', scale: 'lab-balance' },
    { kind: 'add', substance: 'table-salt', mass: 0.005, temperature: 20 },
    { kind: 'weigh', scale: 'lab-balance' },
  ],
  // 11 % is the usual slip: 5 g of salt over the 45 g of water instead of over the whole 50 g of solution.
  choices: [ch('5', msg('mass-fraction-choices')), ch('10', msg('mass-fraction-choices-2')), ch('11', msg('mass-fraction-choices-3')), ch('50', msg('mass-fraction-choices-4'))],
  choicesAt: 'end',
  answerOnBoard: ['fraction:'],
  formulas: ['thermal.mass-fraction'],
  programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 9, item: 'Тема 1. Досліджуємо розчинність речовин і розчини', match: 'same', quote: 'Виготовлення розчинів із заданою масовою часткою розчиненої речовини.' }],
  asides: [msg('mass-fraction-aside-saline')],
  expect: 'reached',
};

export const card = defineVesselCard({ kind: 'mass-fraction', presets: [preset_mass_fraction] });
