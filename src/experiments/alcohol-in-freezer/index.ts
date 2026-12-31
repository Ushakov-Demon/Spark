import { defineVesselExperiment } from '../types.js';
import { answer_alcohol_in_freezer } from './answer.js';
import { card, preset_alcohol_in_freezer } from './preset.js';

export const alcoholInFreezer = defineVesselExperiment({ ...card, answers: { [preset_alcohol_in_freezer.id]: answer_alcohol_in_freezer } });
