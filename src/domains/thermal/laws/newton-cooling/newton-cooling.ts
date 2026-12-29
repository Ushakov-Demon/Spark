import { celsius, kelvin, seconds } from '../../../../core/units.js';
import type { Kelvin, Seconds } from '../../../../core/units.js';
import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/**
 * Analytic Newton cooling: T(t) = T_env + (T0 − T_env)·e^(−t/τ).
 * Used as ground truth in tests and as the "theory" curve in the UI.
 */
export const newtonCooling = (t0: Kelvin, tEnv: Kelvin, tau: Seconds, t: Seconds): Kelvin =>
  kelvin(tEnv + (t0 - tEnv) * Math.exp(-t / tau));

export default defineFormula({
  id: 'thermal.newton-cooling',
  law: 'newton-cooling',
  title: msg('formula-thermal-newton-cooling'),
  latex: 'T(t) = T_{env} + (T_0 - T_{env}) \\cdot e^{-t/\\tau}',
  plain: 'T(t) = T_env + (T₀ − T_env) · e^(−t/τ)',
  argSymbols: ['T₀', 'T_env', 'τ', 't'],
  resultSymbol: 'T(t)',
  variables: {
    'T(t)': { name: msg('formula-thermal-newton-cooling-tt-name'), unit: 'K' },
    'T₀': { name: msg('formula-thermal-newton-cooling-t-name'), unit: 'K' },
    T_env: { name: msg('formula-thermal-newton-cooling-t-env-name'), unit: 'K' },
    τ: { name: msg('formula-thermal-time-constant-variables-name'), unit: 's' },
    t: { name: msg('formula-thermal-newton-cooling-t-name-2'), unit: 's' },
  },
  curriculum: [],
  beyondCurriculum: msg('formula-thermal-newton-cooling-thermal-formulas-beyond-curriculum'),
  explanation: {
    school: msg('formula-thermal-newton-cooling-explanation-school'),
  },
  compute: newtonCooling,
  examples: [
    { args: [celsius(90), celsius(20), seconds(600), seconds(600)], expected: 318.9015608820009, note: 'Чай 90 °C у кімнаті 20 °C, через одну τ → ≈ 45,8 °C' },
  ],
  textSource: 'spark',
  reviewed: false,
});
