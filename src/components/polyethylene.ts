import { cite, sv } from './sourced.js';
import { msg } from '../knowledge/messages.js';
import type { ComponentData } from './types.js';

export const POLYETHYLENE = {
  id: 'polyethylene',
  kind: 'material',
  group: 'material',
  name: msg('component-polyethylene'),
  stateAtRoom: 'solid',
  phases: {
    solid: {
      density: sv(961, 'kg/m³', 'high-density polyethylene (HDPE)', 'single-source', 0.02, [cite('wikipedia-hdpe', 'ca. 0.961 g/cm³; ranges from 930 to 970 kg/m³', '—', 961)], 'Wikipedia: HDPE 930–970 kg/m³.'),
      specificHeat: sv(2100, 'J/(kg·K)', 'polyethylene, temperature not stated', 'single-source', 0.1, [cite('engineeringtoolbox-specific-heat-solids', 'Polyethylene 2.1 kJ/(kg·K)', 'not stated', 2100)], 'One table, without the grade of polyethylene.'),
    },
  },
  electrical: { conducts: 'insulator' },
  description: {
    novice: msg('component-polyethylene-description-novice'),
    school: msg('component-polyethylene-description-school'),
  },
  media: [],
} as const satisfies ComponentData;
