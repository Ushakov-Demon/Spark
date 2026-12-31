import { defineVesselExperiment } from '../types.js';
import { answer_sea_salt } from './answer.js';
import { card, preset_sea_salt } from './preset.js';

export const seaSalt = defineVesselExperiment({ ...card, answers: { [preset_sea_salt.id]: answer_sea_salt } });
