import { defineVesselExperiment } from '../types.js';
import { answer_electrochemical_equivalent } from './answer.js';
import { card, preset_electrochemical_equivalent } from './preset.js';

export const electrochemicalEquivalent = defineVesselExperiment({ ...card, answers: { [preset_electrochemical_equivalent.id]: answer_electrochemical_equivalent } });
