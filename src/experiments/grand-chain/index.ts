import { defineVesselExperiment } from '../types.js';
import { answer_grand_chain } from './answer.js';
import { card, preset_grand_chain } from './preset.js';

export const grandChain = defineVesselExperiment({ ...card, answers: { [preset_grand_chain.id]: answer_grand_chain } });
