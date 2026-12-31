import { defineVesselExperiment } from '../types.js';
import { answer_ice_latent_heat } from './answer.js';
import { card, preset_ice_latent_heat } from './preset.js';

export const iceLatentHeat = defineVesselExperiment({ ...card, answers: { [preset_ice_latent_heat.id]: answer_ice_latent_heat } });
