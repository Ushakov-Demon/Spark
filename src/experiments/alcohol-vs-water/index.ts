import { defineVesselExperiment } from '../types.js';
import { answer_alcohol_vs_water } from './answer.js';
import { card, preset_alcohol_vs_water } from './preset.js';

export const alcoholVsWater = defineVesselExperiment({ ...card, answers: { [preset_alcohol_vs_water.id]: answer_alcohol_vs_water } });
