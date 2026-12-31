import { defineVesselExperiment } from '../types.js';
import { answer_mass_fraction } from './answer.js';
import { card, preset_mass_fraction } from './preset.js';

export const massFraction = defineVesselExperiment({ ...card, answers: { [preset_mass_fraction.id]: answer_mass_fraction } });
