import { defineVesselExperiment } from '../types.js';
import { answer_specific_heat_metal } from './answer.js';
import { card, preset_specific_heat_metal } from './preset.js';

export const specificHeatMetal = defineVesselExperiment({ ...card, answers: { [preset_specific_heat_metal.id]: answer_specific_heat_metal } });
