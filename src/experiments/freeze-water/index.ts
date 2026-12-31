import { defineVesselExperiment } from '../types.js';
import { answer_freeze_water } from './answer.js';
import { card, preset_freeze_water } from './preset.js';

export const freezeWater = defineVesselExperiment({ ...card, answers: { [preset_freeze_water.id]: answer_freeze_water } });
