import { defineVesselExperiment } from '../types.js';
import { answer_supersaturated } from './answer.js';
import { card, preset_supersaturated } from './preset.js';

export const supersaturated = defineVesselExperiment({ ...card, answers: { [preset_supersaturated.id]: answer_supersaturated } });
