import { msg } from '../../knowledge/messages.js';
import { ch, massText, pot, room, THERMAL, varied, vesselFor } from '../../scenarios/preset-kit.js';
import { SUBSTANCES } from '../../substances/catalog.js';
import type { Preset } from '../../scenarios/presets.js';
import { defineVesselCard } from '../types.js';

/** The steel pot on the gas, and the porcelain crucible for the furnace. */
const POT = { vessel: 'pot', size: 1, material: 'steel' } as const;
const CRUCIBLE = { vessel: 'crucible', size: 0.05, material: 'porcelain' } as const;

export const preset_salt_in_pot: Preset = varied(
  {
    ask: msg('salt-in-pot-ask'),
    id: 'salt-in-pot',
    grade: 8,
    topic: THERMAL,
    title: msg('salt-in-pot-title'),
    choices: [ch('melts', msg('salt-in-pot-choices')), ch('too-cold', msg('salt-in-pot-choices-2')), ch('pot-burns', msg('salt-in-pot-choices-3'))],
    formulas: ['thermal.latent-heat', 'thermal.heat-for-temperature-change'],
    programs: [{ program: 'ua-nus-2023-hryhorovych-chemistry', grade: 7, item: 'Тема 3. Досліджуємо речовини та суміші', match: 'related', quote: 'Визначення фізичних властивостей речовин (пластичність, крихкість / твердість, електропровідність, колір, температура кипіння / плавлення).' }],
    quoteHas: 'плавлен',
    asides: [msg('salt-in-pot-aside-raoult')],
    expect: 'stalls',
  },
  {
    // Any amount of salt (the pot and then the crucible are chosen to hold it).
    controls: [{ id: 'mass', label: msg('salt-in-pot-mass'), kind: 'number', unit: 'g', min: 0.1, max: 10000, step: 0, value: 100 }],
    build: (v) => {
      const mass = Number(v['mass']);
      const liters = mass / SUBSTANCES['table-salt'].liquid.density.value;
      const crucible = vesselFor(CRUCIBLE, liters);
      return {
        question: msg('salt-in-pot-question-of', { mass: massText(mass) }),
        params: { ...room, ...vesselFor(POT, liters), action: 'melt', substance: 'table-salt', startTemp: 20, heater: { id: 'gas-hob', rating: 1750, knob: 1 } },
        plan: [
          { kind: 'fresh', set: { vessel: crucible.vessel, size: crucible.size, material: crucible.material }, label: msg('salt-in-pot-plan-label') },
          { kind: 'operation', action: 'melt', cooler: { id: 'muffle-furnace', setpoint: 900 }, label: msg('salt-in-pot-plan-label-2') },
        ],
      };
    },
  },
);

export const card = defineVesselCard({ kind: 'salt-in-pot', presets: [preset_salt_in_pot] });
