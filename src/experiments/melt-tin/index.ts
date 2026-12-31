import { defineVesselExperiment } from '../types.js';
import { answer_melt_tin } from './answer.js';
import { card, preset_melt_tin } from './preset.js';

export const meltTin = defineVesselExperiment({ ...card, answers: { [preset_melt_tin.id]: answer_melt_tin } });
