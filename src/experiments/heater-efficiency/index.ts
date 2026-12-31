import { defineVesselExperiment } from '../types.js';
import { answer_heater_efficiency } from './answer.js';
import { card, preset_heater_efficiency } from './preset.js';

export const heaterEfficiency = defineVesselExperiment({ ...card, answers: { [preset_heater_efficiency.id]: answer_heater_efficiency } });
