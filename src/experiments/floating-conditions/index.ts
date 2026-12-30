import { defineVesselExperiment } from '../types.js';
import { answer_floating_conditions } from './answer.js';
import { card, preset_floating_conditions } from './preset.js';

export const floatingConditions = defineVesselExperiment({ ...card, answers: { [preset_floating_conditions.id]: answer_floating_conditions } });
