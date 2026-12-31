import { defineVesselExperiment } from '../types.js';
import { answer_salt_in_pot } from './answer.js';
import { card, preset_salt_in_pot } from './preset.js';

export const saltInPot = defineVesselExperiment({ ...card, answers: { [preset_salt_in_pot.id]: answer_salt_in_pot } });
