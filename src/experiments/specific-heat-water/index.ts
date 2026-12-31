import { defineVesselExperiment } from '../types.js';
import { answer_specific_heat_water } from './answer.js';
import { card, preset_specific_heat_water } from './preset.js';

export const specificHeatWater = defineVesselExperiment({ ...card, answers: { [preset_specific_heat_water.id]: answer_specific_heat_water } });
