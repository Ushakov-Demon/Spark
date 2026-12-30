import { defineVesselExperiment } from '../types.js';
import { answer_archimedes_salt } from './answer.js';
import { card, preset_archimedes_salt } from './preset.js';

export const archimedesSalt = defineVesselExperiment({ ...card, answers: { [preset_archimedes_salt.id]: answer_archimedes_salt } });
