import { COMPONENTS, molarMass, type ComponentId, type Electrolysis } from '../../components/index.js';
import { STANDARD_ATMOSPHERE } from '../mechanics/constants.js';
import { GAS_CONSTANT } from '../thermal/constants.js';
import { FARADAY_CONSTANT } from './constants.js';

export { FARADAY_CONSTANT } from './constants.js';
export { GAS_CONSTANT } from '../thermal/constants.js';
/** The Faraday constant, C/mol, as a number for the sums. */
export const FARADAY = FARADAY_CONSTANT.value;

export interface GasAmount {
  readonly component: ComponentId;
  readonly moles: number;
  readonly mass: number; // kg
  /** Volume at the given temperature and 1 atm, m³ (ideal gas). */
  readonly volume: number;
}

/** Faraday's law: n = Q / (z·F) for each electrode's gas; volume by the ideal gas law. */
export function electrolysisGases(e: Electrolysis, charge: number, temperatureK: number, pressure = STANDARD_ATMOSPHERE.value): GasAmount[] {
  return [e.cathode, e.anode].map((side) => {
    const component = side.component as ComponentId;
    const moles = charge / (side.electrons * FARADAY);
    const M = molarMass(COMPONENTS[component]) ?? 0;
    return { component, moles, mass: moles * M, volume: (moles * GAS_CONSTANT.value * temperatureK) / pressure };
  });
}
