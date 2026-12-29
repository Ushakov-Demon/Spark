import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { density } from '../density/density.js';

/** The Reynolds number of a flow in a pipe: Re = ρ·v·D / μ (laminar below ≈ 2300). */
export const reynolds = (density: number, speed: number, diameter: number, viscosity: number): number => (density * speed * diameter) / viscosity;

export default defineFormula({
  id: 'mechanics.reynolds',
  law: 'hagen-poiseuille',
  title: msg('formula-mechanics-reynolds'),
  latex: '\\mathrm{Re} = \\dfrac{\\rho v D}{\\mu}',
  plain: 'Re = ρ·v·D / μ',
  argSymbols: ['ρ', 'v', 'D', 'μ'],
  resultSymbol: 'Re',
  variables: {
    Re: { name: msg('formula-mechanics-reynolds-re-name'), unit: '1' },
    'ρ': { name: msg('formula-mechanics-buoyant-force-variables-name'), unit: 'kg/m³' },
    v: { name: msg('formula-mechanics-poiseuille-v-name'), unit: 'm/s' },
    D: { name: msg('formula-mechanics-poiseuille-d-name'), unit: 'm' },
    'μ': { name: msg('formula-mechanics-poiseuille-variables-name'), unit: 'Pa·s' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-mechanics-reynolds-mechanics-formulas-beyond-curriculum'),
  explanation: {
    novice: msg('formula-mechanics-reynolds-explanation-novice'),
    school: msg('formula-mechanics-reynolds-explanation-school'),
  },
  compute: reynolds,
  examples: [{ args: [997.05, 0.337, 0.006, 1.0016e-3], expected: 2012.8, note: 'water at 0.34 m/s in a 6 mm tube' }],
  textSource: 'spark',
  reviewed: false,
});
