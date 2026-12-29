import { defineFormula } from '../../../../knowledge/types.js';
import { msg } from '../../../../knowledge/messages.js';
import { laminarHeadLoss } from './poiseuille.js';

/**
 * A liquid let out of a vessel through a pipe and a nozzle, the nozzle `head` below its surface: its speed out of the
 * nozzle. The head is spent on that speed and on the pipe's (laminar) friction: H = v²/(2g) + 32·μ·L·v_pipe/(ρ·g·D²),
 * v_pipe = v·(d/D)² — the same water through the wider pipe, slower.
 */
export const pipeOutflowSpeed = (head: number, g: number, length: number, pipe: number, nozzle: number, density: number, viscosity: number): number => {
  if (head <= 0) return 0;
  const a = 1 / (2 * g);
  const b = laminarHeadLoss(viscosity, length, (nozzle / pipe) ** 2, density, g, pipe);
  return (-b + Math.sqrt(b * b + 4 * a * head)) / (2 * a);
};

export default defineFormula({
  id: 'mechanics.pipe-outflow-speed',
  law: 'hagen-poiseuille',
  title: msg('formula-mechanics-pipe-outflow-speed'),
  latex: 'H = \\dfrac{v^2}{2g} + \\dfrac{32\\,\\mu L v (d/D)^2}{\\rho g D^2}',
  plain: 'H = v²/(2g) + 32·μ·L·v·(d/D)²/(ρ·g·D²)',
  argSymbols: ['H', 'g', 'L', 'D', 'd', 'ρ', 'μ'],
  resultSymbol: 'v',
  variables: {
    'H': { name: msg('formula-mechanics-pipe-outflow-speed-head-name'), unit: 'm' },
    'g': { name: msg('formula-mechanics-pipe-outflow-speed-g-name'), unit: 'N/kg' },
    'L': { name: msg('formula-mechanics-pipe-outflow-speed-length-name'), unit: 'm' },
    'D': { name: msg('formula-mechanics-pipe-outflow-speed-pipe-name'), unit: 'm' },
    'd': { name: msg('formula-mechanics-pipe-outflow-speed-nozzle-name'), unit: 'm' },
    'ρ': { name: msg('formula-mechanics-pipe-outflow-speed-rho-name'), unit: 'kg/m³' },
    'μ': { name: msg('formula-mechanics-pipe-outflow-speed-mu-name'), unit: 'Pa·s' },
    'v': { name: msg('formula-mechanics-pipe-outflow-speed-v-name'), unit: 'm/s' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-pipe-outflow-speed-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-pipe-outflow-speed-explanation-novice'),
    school: msg('formula-mechanics-pipe-outflow-speed-explanation-school'),
  },
  compute: pipeOutflowSpeed,
  examples: [{ args: [0.5, 9.80665, 1, 0.008, 0.003, 997, 0.00089], expected: 3.0694196532161926, note: 'water, half a metre of head, a metre of 8 mm tube, a 3 mm nozzle' }],
  textSource: 'spark',
  reviewed: false,
});
