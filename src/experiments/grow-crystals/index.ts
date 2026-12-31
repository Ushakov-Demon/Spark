import { defineVesselExperiment } from '../types.js';
import { answer_grow_crystals } from './answer.js';
import { card, preset_grow_crystals } from './preset.js';

export const growCrystals = defineVesselExperiment({ ...card, answers: { [preset_grow_crystals.id]: answer_grow_crystals } });
