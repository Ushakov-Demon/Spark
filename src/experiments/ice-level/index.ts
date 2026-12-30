import { defineVesselExperiment } from '../types.js';
import { answer_ice_level } from './answer.js';
import { card, preset_ice_level } from './preset.js';

export const iceLevel = defineVesselExperiment({ ...card, answers: { [preset_ice_level.id]: answer_ice_level } });
