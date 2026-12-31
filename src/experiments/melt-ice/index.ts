import { defineVesselExperiment } from '../types.js';
import { answer_melt_ice } from './answer.js';
import { card, preset_melt_ice } from './preset.js';

export const meltIce = defineVesselExperiment({ ...card, answers: { [preset_melt_ice.id]: answer_melt_ice } });
