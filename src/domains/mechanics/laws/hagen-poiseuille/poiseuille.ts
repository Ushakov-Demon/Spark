import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { density } from '../density/density.js';

/** Hagen–Poiseuille as a lost height: a liquid in laminar flow through a pipe loses h = 32·μ·L·v / (ρ·g·D²) of its head. */
export const laminarHeadLoss = (viscosity: number, length: number, speed: number, density: number, g: number, diameter: number): number => (32 * viscosity * length * speed) / (density * g * diameter * diameter);

export default defineFormula({
  id: 'mechanics.poiseuille',
  law: 'hagen-poiseuille',
  title: msg('formula-mechanics-poiseuille'),
  latex: 'h_f = \\dfrac{32 \\mu L v}{\\rho g D^2}',
  plain: 'h_f = 32·μ·L·v / (ρ·g·D²)',
  argSymbols: ['μ', 'L', 'v', 'ρ', 'g', 'D'],
  resultSymbol: 'h_f',
  variables: {
    'h_f': { name: msg('formula-mechanics-poiseuille-h-f-name'), unit: 'm' },
    'μ': { name: msg('formula-mechanics-poiseuille-variables-name'), unit: 'Pa·s' },
    L: { name: msg('formula-mechanics-poiseuille-l-name'), unit: 'm' },
    v: { name: msg('formula-mechanics-poiseuille-v-name'), unit: 'm/s' },
    'ρ': { name: msg('formula-mechanics-buoyant-force-variables-name'), unit: 'kg/m³' },
    g: { name: msg('formula-mechanics-weight-g-name'), unit: 'm/s²' },
    D: { name: msg('formula-mechanics-poiseuille-d-name'), unit: 'm' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-poiseuille-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-poiseuille-explanation-novice'),
    school: msg('formula-mechanics-poiseuille-explanation-school'),
  },
  compute: laminarHeadLoss,
  examples: [{ args: [1.0016e-3, 1, 0.337, 997.05, 9.80665, 0.006], expected: 0.030744, note: 'water at 0.34 m/s through 1 m of a 6 mm tube' }],
  textSource: 'spark',
  reviewed: false,
});
