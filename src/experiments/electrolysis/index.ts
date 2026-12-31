import { defineVesselExperiment } from '../types.js';
import { answer_electrolysis } from './answer.js';
import { card, preset_electrolysis } from './preset.js';

export const electrolysis = defineVesselExperiment({ ...card, answers: { [preset_electrolysis.id]: answer_electrolysis } });
