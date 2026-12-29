import { cite, sv } from './sourced.js';
import { msg } from '../knowledge/messages.js';
import type { ComponentData } from './types.js';

export const ACRYLIC = {
  id: 'acrylic',
  kind: 'material',
  group: 'material',
  name: msg('component-acrylic'),
  stateAtRoom: 'solid',
  phases: {
    solid: {
      density: sv(1180, 'kg/m³', 'acrylic glass (PMMA)', 'single-source', 0.02, [cite('wikipedia-pmma', 'Infobox: density 1.18 g/cm³; text: 1.17–1.20', '—', 1180)], 'Wikipedia gives 1.17–1.20 g/cm³; the infobox value.'),
      specificHeat: sv(1500, 'J/(kg·K)', 'PMMA, temperature not stated', 'single-source', 0.05, [cite('engineeringtoolbox-specific-heat-capacity', 'Polymethylmethacrylate 1500 (Lucite: 1460)', 'not stated', 1500)], 'One table; its Lucite row (PMMA by another name) gives 1460.'),
    },
  },
  electrical: { conducts: 'insulator' },
  description: {
    novice: msg('component-acrylic-description-novice'),
    school: msg('component-acrylic-description-school'),
  },
  media: [],
} as const satisfies ComponentData;
