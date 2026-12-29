import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/**
 * The shortest way between two places along the Earth's surface (a ball of radius R), by their latitudes and longitudes
 * in degrees: the haversine formula.
 */
export const greatCircleDistance = (lat1: number, lon1: number, lat2: number, lon2: number, radius: number): number => {
  const rad = Math.PI / 180;
  const a = Math.sin(((lat2 - lat1) * rad) / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lon2 - lon1) * rad) / 2) ** 2;
  return 2 * radius * Math.asin(Math.min(1, Math.sqrt(a)));
};

export default defineFormula({
  id: 'mechanics.great-circle',
  law: 'map-scale',
  title: msg('formula-mechanics-great-circle'),
  latex: 'L = 2R \\arcsin\\sqrt{\\sin^2\\tfrac{\\Delta\\varphi}{2} + \\cos\\varphi_1 \\cos\\varphi_2 \\sin^2\\tfrac{\\Delta\\lambda}{2}}',
  plain: 'L = 2R·arcsin √(sin²(Δφ/2) + cos φ₁·cos φ₂·sin²(Δλ/2))',
  argSymbols: ['φ₁', 'λ₁', 'φ₂', 'λ₂', 'R'],
  resultSymbol: 'L',
  variables: {
    L: { name: msg('formula-mechanics-great-circle-l-name'), unit: 'm' },
    'φ₁': { name: msg('formula-mechanics-great-circle-variables-name'), unit: '°' },
    'λ₁': { name: msg('formula-mechanics-great-circle-variables-name-2'), unit: '°' },
    'φ₂': { name: msg('formula-mechanics-great-circle-variables-name-3'), unit: '°' },
    'λ₂': { name: msg('formula-mechanics-great-circle-variables-name-4'), unit: '°' },
    R: { name: msg('formula-mechanics-great-circle-r-name'), unit: 'm' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-great-circle-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-great-circle-explanation-novice'),
    school: msg('formula-mechanics-great-circle-explanation-school'),
  },
  compute: greatCircleDistance,
  examples: [{ args: [50.45, 30.5233, 49.8425, 24.03222, 6_371_008.8], expected: 467286.96164505347, note: 'Kyiv — Lviv' }],
  textSource: 'spark',
  reviewed: false,
});
