import { cite, estimate, sv } from './sourced.js';
import { msg } from '../knowledge/messages.js';
import type { ComponentData } from './types.js';

export const PLASTICINE = {
  id: 'plasticine',
  kind: 'material',
  group: 'material',
  name: msg('component-plasticine'),
  stateAtRoom: 'solid',
  phases: {
    solid: {
      density: sv(1600, 'kg/m³', 'modelling plasticine', 'estimate', 0.15, [cite('spark', 'estimate', 'school texts take 1.5 g/cm³; makes filled with chalk or clay are denser', 1600)], 'Estimate: makes differ.'),
      specificHeat: estimate(1500, 'J/(kg·K)', 'modelling plasticine', 920, 2900, 'No table found: plasticine is clay or chalk (clay 0.92 kJ/(kg·K)) worked up with oil and wax (paraffin wax 2.9) — between the two.'),
    },
  },
  electrical: { conducts: 'insulator' },
  description: {
    novice: msg('component-plasticine-description-novice'),
    school: msg('component-plasticine-description-school'),
  },
  media: [],
} as const satisfies ComponentData;
