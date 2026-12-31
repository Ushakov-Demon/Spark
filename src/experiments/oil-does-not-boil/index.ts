import { defineVesselExperiment } from '../types.js';
import { answer_oil_does_not_boil } from './answer.js';
import { card, preset_oil_does_not_boil } from './preset.js';

export const oilDoesNotBoil = defineVesselExperiment({ ...card, answers: { [preset_oil_does_not_boil.id]: answer_oil_does_not_boil } });
