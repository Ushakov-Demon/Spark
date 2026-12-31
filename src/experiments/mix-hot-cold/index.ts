import { defineVesselExperiment } from '../types.js';
import { answer_mix_hot_cold } from './answer.js';
import { card, preset_mix_hot_cold } from './preset.js';

export const mixHotCold = defineVesselExperiment({ ...card, answers: { [preset_mix_hot_cold.id]: answer_mix_hot_cold } });
