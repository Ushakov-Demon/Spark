// Made by `npx tsx scripts/domains.ts` from the folders beside it — do not edit by hand: add a law as a folder, a formula as a file in it.
import { conductionConductance, convectionConductance, crystalsOnCooling, energyBalance, energyFromPower, equilibriumTemperature, evaporationRate, heatCapacityOf, heatFlow, heatForTemperatureChange, heatOfSolution, idealGasDensity, latentHeat, massFraction, newtonCooling, seriesConductance, timeConstant } from './functions.js';

/** Each formula's function by the formula's id. */
export const THERMAL_COMPUTE = {
  'thermal.energy-balance': energyBalance,
  'thermal.evaporation-rate': evaporationRate,
  'thermal.conduction-conductance': conductionConductance,
  'thermal.equilibrium-temperature': equilibriumTemperature,
  'thermal.heat-of-solution': heatOfSolution,
  'thermal.gas-density': idealGasDensity,
  'thermal.latent-heat': latentHeat,
  'thermal.heat-flow': heatFlow,
  'thermal.series-conductance': seriesConductance,
  'thermal.mass-fraction': massFraction,
  'thermal.convection-conductance': convectionConductance,
  'thermal.newton-cooling': newtonCooling,
  'thermal.time-constant': timeConstant,
  'thermal.energy-from-power': energyFromPower,
  'thermal.crystals-on-cooling': crystalsOnCooling,
  'thermal.heat-capacity': heatCapacityOf,
  'thermal.heat-for-temperature-change': heatForTemperatureChange,
} as const;
