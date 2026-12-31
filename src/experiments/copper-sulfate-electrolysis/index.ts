import { defineVesselExperiment } from '../types.js';
import { answer_copper_sulfate_electrolysis } from './answer.js';
import { card, preset_copper_sulfate_electrolysis } from './preset.js';

export const copperSulfateElectrolysis = defineVesselExperiment({ ...card, answers: { [preset_copper_sulfate_electrolysis.id]: answer_copper_sulfate_electrolysis } });
