import { defineVesselExperiment } from '../types.js';
import { answer_which_metal } from './answer.js';
import { card, preset_which_metal } from './preset.js';

export const whichMetal = defineVesselExperiment({ ...card, answers: { [preset_which_metal.id]: answer_which_metal } });
