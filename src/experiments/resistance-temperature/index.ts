import { defineVesselExperiment } from '../types.js';
import { answer_resistance_temperature } from './answer.js';
import { card, preset_resistance_temperature } from './preset.js';

export const resistanceTemperature = defineVesselExperiment({ ...card, answers: { [preset_resistance_temperature.id]: answer_resistance_temperature } });
