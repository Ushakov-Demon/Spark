import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';

/** The Sun's height above the horizon, degrees: cos z = sin φ·sin δ + cos φ·cos δ·cos H, h = 90° − z. */
export const sunAltitude = (latitude: number, declination: number, hour: number): number => {
  const r = Math.PI / 180;
  const cz = Math.sin(latitude * r) * Math.sin(declination * r) + Math.cos(latitude * r) * Math.cos(declination * r) * Math.cos(hour * r);
  return 90 - Math.acos(Math.max(-1, Math.min(1, cz))) / r;
};

export default defineFormula({
  id: 'mechanics.sun-altitude',
  law: 'sun-and-time',
  title: msg('formula-mechanics-sun-altitude'),
  latex: 'h = 90^\\circ - \\arccos(\\sin\\varphi \\sin\\delta + \\cos\\varphi \\cos\\delta \\cos H)',
  plain: 'h = 90° − arccos(sin φ·sin δ + cos φ·cos δ·cos H)',
  argSymbols: ['φ', 'δ', 'H'],
  resultSymbol: 'h',
  variables: {
    'φ': { name: msg('formula-mechanics-sun-altitude-phi-name'), unit: '°' },
    'δ': { name: msg('formula-mechanics-sun-altitude-delta-name'), unit: '°' },
    'H': { name: msg('formula-mechanics-sun-altitude-hour-name'), unit: '°' },
    'h': { name: msg('formula-mechanics-sun-altitude-h-name'), unit: '°' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-sun-altitude-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-sun-altitude-explanation-novice'),
    school: msg('formula-mechanics-sun-altitude-explanation-school'),
  },
  compute: sunAltitude,
  examples: [{ args: [50.45, 0, 0], expected: 39.55, note: 'Kyiv at true noon on the equinox' }],
  textSource: 'spark',
  reviewed: false,
});
