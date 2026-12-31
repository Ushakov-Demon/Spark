import { defineVesselExperiment } from '../types.js';
import { answer_stearic_cooling } from './answer.js';
import { card, preset_stearic_cooling } from './preset.js';

export const stearicCooling = defineVesselExperiment({ ...card, answers: { [preset_stearic_cooling.id]: answer_stearic_cooling } });
