import { defineVesselExperiment } from '../types.js';
import { answer_boil_a_litre } from './answer.js';
import { card, preset_boil_a_litre } from './preset.js';

export const boilALitre = defineVesselExperiment({ ...card, answers: { [preset_boil_a_litre.id]: answer_boil_a_litre } });
