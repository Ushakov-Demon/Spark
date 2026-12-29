import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';
import { UA_ATMOSPHERE } from '../../curriculum.js';

/** The air's pressure from the force on a syringe's plunger: its area from the scale, S = V / l, so p = F·l / V. */
export const syringePressure = (force: number, length: number, volume: number): number => (force * length) / volume;

export default defineFormula({
  id: 'mechanics.atmosphere-syringe',
  law: 'atmospheric-pressure',
  title: msg('formula-mechanics-atmosphere-syringe'),
  latex: 'p = \\dfrac{F}{S} = \\dfrac{F\\,l}{V}',
  plain: 'p = F / S = F·l / V',
  argSymbols: ['F', 'l', 'V'],
  resultSymbol: 'p',
  variables: {
    p: { name: msg('formula-mechanics-atmosphere-syringe-p-name'), unit: 'Pa' },
    F: { name: msg('formula-mechanics-atmosphere-syringe-f-name'), unit: 'N' },
    l: { name: msg('formula-mechanics-atmosphere-syringe-l-name'), unit: 'm' },
    V: { name: msg('formula-mechanics-atmosphere-syringe-v-name'), unit: 'm³' },
  },
  curriculum: UA_ATMOSPHERE,
  explanation: {
    novice: msg('formula-mechanics-atmosphere-syringe-explanation-novice'),
    school: msg('formula-mechanics-atmosphere-syringe-explanation-school'),
  },
  compute: syringePressure,
  examples: [{ args: [1.7, 0.057, 1e-6], expected: 96900, note: '1.7 N on a 1 mL syringe with a 5.7 cm scale' }],
  textSource: 'spark',
  reviewed: false,
});
