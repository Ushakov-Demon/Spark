import { defineVesselExperiment } from '../types.js';
import { answer_does_water_conduct } from './answer.js';
import { card, preset_does_water_conduct } from './preset.js';

export const doesWaterConduct = defineVesselExperiment({ ...card, answers: { [preset_does_water_conduct.id]: answer_does_water_conduct } });
