import { defineVesselExperiment } from '../types.js';
import { answer_hydrostatic_weighing } from './answer.js';
import { card, preset_hydrostatic_weighing } from './preset.js';

export const hydrostaticWeighing = defineVesselExperiment({ ...card, answers: { [preset_hydrostatic_weighing.id]: answer_hydrostatic_weighing } });
