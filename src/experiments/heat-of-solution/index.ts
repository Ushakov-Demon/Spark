import { defineVesselExperiment } from '../types.js';
import { answer_heat_of_solution } from './answer.js';
import { card, preset_heat_of_solution } from './preset.js';

export const heatOfSolution = defineVesselExperiment({ ...card, answers: { [preset_heat_of_solution.id]: answer_heat_of_solution } });
