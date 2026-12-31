import { defineVesselExperiment } from '../types.js';
import { answer_weigh_the_water } from './answer.js';
import { card, preset_weigh_the_water } from './preset.js';

export const weighTheWater = defineVesselExperiment({ ...card, answers: { [preset_weigh_the_water.id]: answer_weigh_the_water } });
