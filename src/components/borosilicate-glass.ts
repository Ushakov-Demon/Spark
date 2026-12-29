import { cite, sv } from './sourced.js';
import { msg } from '../knowledge/messages.js';
import type { ComponentData } from './types.js';

export const BOROSILICATE_GLASS = {
  id: 'borosilicate-glass',
  kind: 'material',
  group: 'material',
  name: msg('component-borosilicate-glass'),
  stateAtRoom: 'solid',
  phases: {
    solid: {
      density: sv(2230, 'kg/m³', 'borosilicate glass 3.3', 'single-source', 0.01, [cite('labbox-borosilicate-33', 'density 2.23 ± 0.02 g/cm³', '—', 2230)], 'A maker\'s data sheet (ISO 3585 glass).'),
      specificHeat: sv(750, 'J/(kg·K)', 'Pyrex glass, temperature not stated', 'single-source', 0.12, [cite('engineeringtoolbox-specific-heat-solids', 'Glass, Pyrex 0.75 kJ/(kg·K) (another row, «Pyrex glass»: 0.84)', 'not stated', 750)], 'One table with two Pyrex rows, 0.75 and 0.84.'),
    },
  },
  electrical: { conducts: 'insulator' },
  description: {
    novice: msg('component-borosilicate-glass-description-novice'),
    school: msg('component-borosilicate-glass-description-school'),
  },
  media: [],
} as const satisfies ComponentData;
