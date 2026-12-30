import { defineVesselExperiment } from '../types.js';
import { answer_mystery_metal } from './answer.js';
import { card, preset_mystery_metal } from './preset.js';

export const mysteryMetal = defineVesselExperiment({ ...card, answers: { [preset_mystery_metal.id]: answer_mystery_metal } });
