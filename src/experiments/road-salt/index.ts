import { defineVesselExperiment } from '../types.js';
import { answer_road_salt } from './answer.js';
import { card, preset_road_salt } from './preset.js';

export const roadSalt = defineVesselExperiment({ ...card, answers: { [preset_road_salt.id]: answer_road_salt } });
