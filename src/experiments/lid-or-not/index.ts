import { defineVesselExperiment } from '../types.js';
import { answer_lid_or_not } from './answer.js';
import { card, preset_lid_or_not } from './preset.js';

export const lidOrNot = defineVesselExperiment({ ...card, answers: { [preset_lid_or_not.id]: answer_lid_or_not } });
