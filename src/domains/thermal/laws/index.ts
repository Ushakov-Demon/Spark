// Made by `npx tsx scripts/domains.ts` from the folders beside it — do not edit by hand: add a law as a folder, a formula as a file in it.
import type { FormulaSpec, LawSpec } from '../../../knowledge/types.js';
import law_energyConservation from './energy-conservation/law.js';
import formula_energyConservation_energyBalance from './energy-conservation/energy-balance.js';
import law_evaporation from './evaporation/law.js';
import formula_evaporation_evaporationRate from './evaporation/evaporation-rate.js';
import law_fourierConduction from './fourier-conduction/law.js';
import formula_fourierConduction_conductionConductance from './fourier-conduction/conduction-conductance.js';
import law_heatBalance from './heat-balance/law.js';
import formula_heatBalance_equilibriumTemperature from './heat-balance/equilibrium-temperature.js';
import formula_heatBalance_specificHeatByBalance from './heat-balance/specific-heat-by-balance.js';
import law_heatOfSolution from './heat-of-solution/law.js';
import formula_heatOfSolution_heatOfSolution from './heat-of-solution/heat-of-solution.js';
import formula_heatOfSolution_molesMass from './heat-of-solution/moles-mass.js';
import formula_heatOfSolution_soluteMoles from './heat-of-solution/solute-moles.js';
import law_idealGas from './ideal-gas/law.js';
import formula_idealGas_gasDensity from './ideal-gas/gas-density.js';
import formula_idealGas_gasVolume from './ideal-gas/gas-volume.js';
import law_latentHeat from './latent-heat/law.js';
import formula_latentHeat_latentHeat from './latent-heat/latent-heat.js';
import law_linearHeatTransfer from './linear-heat-transfer/law.js';
import formula_linearHeatTransfer_heatFlow from './linear-heat-transfer/heat-flow.js';
import formula_linearHeatTransfer_seriesConductance from './linear-heat-transfer/series-conductance.js';
import law_massFraction from './mass-fraction/law.js';
import formula_massFraction_massFraction from './mass-fraction/mass-fraction.js';
import law_newtonCooling from './newton-cooling/law.js';
import formula_newtonCooling_convectionConductance from './newton-cooling/convection-conductance.js';
import formula_newtonCooling_newtonCooling from './newton-cooling/newton-cooling.js';
import formula_newtonCooling_timeConstant from './newton-cooling/time-constant.js';
import law_power from './power/law.js';
import formula_power_energyFromPower from './power/energy-from-power.js';
import law_solubility from './solubility/law.js';
import formula_solubility_crystalsOnCooling from './solubility/crystals-on-cooling.js';
import law_specificHeat from './specific-heat/law.js';
import formula_specificHeat_heatCapacity from './specific-heat/heat-capacity.js';
import formula_specificHeat_heatForTemperatureChange from './specific-heat/heat-for-temperature-change.js';
import formula_specificHeat_specificHeatFromHeat from './specific-heat/specific-heat-from-heat.js';

export const THERMAL_LAWS: readonly LawSpec[] = [
  law_energyConservation,
  law_evaporation,
  law_fourierConduction,
  law_heatBalance,
  law_heatOfSolution,
  law_idealGas,
  law_latentHeat,
  law_linearHeatTransfer,
  law_massFraction,
  law_newtonCooling,
  law_power,
  law_solubility,
  law_specificHeat,
];

export const THERMAL_FORMULAS: readonly FormulaSpec[] = [
  formula_energyConservation_energyBalance,
  formula_evaporation_evaporationRate,
  formula_fourierConduction_conductionConductance,
  formula_heatBalance_equilibriumTemperature,
  formula_heatBalance_specificHeatByBalance,
  formula_heatOfSolution_heatOfSolution,
  formula_heatOfSolution_molesMass,
  formula_heatOfSolution_soluteMoles,
  formula_idealGas_gasDensity,
  formula_idealGas_gasVolume,
  formula_latentHeat_latentHeat,
  formula_linearHeatTransfer_heatFlow,
  formula_linearHeatTransfer_seriesConductance,
  formula_massFraction_massFraction,
  formula_newtonCooling_convectionConductance,
  formula_newtonCooling_newtonCooling,
  formula_newtonCooling_timeConstant,
  formula_power_energyFromPower,
  formula_solubility_crystalsOnCooling,
  formula_specificHeat_heatCapacity,
  formula_specificHeat_heatForTemperatureChange,
  formula_specificHeat_specificHeatFromHeat,
];
