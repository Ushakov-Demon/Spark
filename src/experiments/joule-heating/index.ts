import { defineVesselExperiment } from '../types.js';
import { answer_joule_heating } from './answer.js';
import { card, preset_joule_heating } from './preset.js';

export const jouleHeating = defineVesselExperiment({ ...card, answers: { [preset_joule_heating.id]: answer_joule_heating } });
