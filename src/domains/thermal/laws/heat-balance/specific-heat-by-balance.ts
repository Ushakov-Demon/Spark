import { msg } from '../../../../knowledge/messages.js';
import { defineFormula } from '../../../../knowledge/types.js';

/**
 * A body's specific heat from the heat balance in a calorimeter: what the water took, c_w·m_w·(θ − t₁), the body gave
 * cooling from t₂ to θ, so c = c_w·m_w·(θ − t₁) / (m·(t₂ − θ)) (no losses).
 */
export const specificHeatByBalance = (waterHeat: number, waterMass: number, waterStart: number, mass: number, bodyStart: number, final: number): number =>
  (waterHeat * waterMass * (final - waterStart)) / (mass * (bodyStart - final));

export default defineFormula({
  id: 'thermal.specific-heat-by-balance',
  law: 'heat-balance',
  title: msg('formula-thermal-specific-heat-by-balance'),
  latex: 'c = \\dfrac{c_в m_в (\\theta - t_1)}{m (t_2 - \\theta)}',
  plain: 'c = c_в·m_в·(θ − t₁) / (m·(t₂ − θ))',
  argSymbols: ['c_в', 'm_в', 't₁', 'm', 't₂', 'θ'],
  resultSymbol: 'c',
  variables: {
    c_в: { name: msg('formula-thermal-specific-heat-by-balance-cw-name'), unit: 'J/(kg·K)' },
    m_в: { name: msg('formula-thermal-specific-heat-by-balance-mw-name'), unit: 'kg' },
    't₁': { name: msg('formula-thermal-specific-heat-by-balance-t1-name'), unit: '°C' },
    m: { name: msg('formula-thermal-specific-heat-by-balance-m-name'), unit: 'kg' },
    't₂': { name: msg('formula-thermal-specific-heat-by-balance-t2-name'), unit: '°C' },
    θ: { name: msg('formula-thermal-equilibrium-temperature-variables-name'), unit: '°C' },
    c: { name: msg('formula-thermal-heat-for-temperature-change-c-name'), unit: 'J/(kg·K)' },
  },
  curriculum: [
    { program: 'ua-nus-2023-holovko', grade: 8, depth: 'quantitative', quote: 'Тепловий баланс.' },
    { program: 'ua-2017', grade: 8, depth: 'quantitative', quote: 'Рівняння теплового балансу.' },
  ],
  explanation: {
    novice: msg('formula-thermal-specific-heat-by-balance-explanation-novice'),
    school: msg('formula-thermal-specific-heat-by-balance-explanation-school'),
  },
  compute: specificHeatByBalance,
  examples: [{ args: [4180, 0.2, 20, 0.1, 100, 25], expected: 557.3333333333334, note: '100 g from boiling water warms 200 g of water from 20 to 25 °C, J/(kg·K)' }],
  textSource: 'spark',
  reviewed: false,
});
