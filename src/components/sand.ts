import { cite, sv } from './sourced.js';
import { msg } from '../knowledge/messages.js';
import type { ComponentData } from './types.js';

export const SAND = {
  id: 'sand',
  kind: 'material',
  group: 'mineral',
  name: msg('component-sand'),
  stateAtRoom: 'solid',
  phases: {
    solid: {
      density: sv(1555, 'kg/m³', 'dry sand, bulk', 'single-source', 0.05, [cite('engineeringtoolbox-dirt-densities', 'sand, dry 1555 kg/m³', '—', 1555)], 'Depends on the grain and how it is packed: a bulk (with the air between grains), not the grains\' own density.'),
      specificHeat: sv(800, 'J/(kg·K)', 'dry sand', 'single-source', 0.1, [cite('engineeringtoolbox-specific-heat-solids', 'Sand, dry 0.80 kJ/(kg·K)', 'not stated', 800)], 'One table.'),
    },
  },
  electrical: { conducts: 'insulator' },
  description: {
    novice: msg('component-sand-description-novice'),
    school: msg('component-sand-description-school'),
  },
  media: [],
} as const satisfies ComponentData;
