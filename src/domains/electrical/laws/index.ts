// Made by `npx tsx scripts/domains.ts` from the folders beside it — do not edit by hand: add a law as a folder, a formula as a file in it.
import type { FormulaSpec, LawSpec } from '../../../knowledge/types.js';
import law_electricPower from './electric-power/law.js';
import formula_electricPower_power from './electric-power/power.js';
import law_electromagnet from './electromagnet/law.js';
import formula_electromagnet_compassField from './electromagnet/compass-field.js';
import law_electromagneticInduction from './electromagnetic-induction/law.js';
import formula_electromagneticInduction_inducedEmf from './electromagnetic-induction/induced-emf.js';
import law_faradayElectrolysis from './faraday-electrolysis/law.js';
import formula_faradayElectrolysis_electrochemicalEquivalent from './faraday-electrolysis/electrochemical-equivalent.js';
import formula_faradayElectrolysis_faradayEquivalent from './faraday-electrolysis/faraday-equivalent.js';
import formula_faradayElectrolysis_faradayMoles from './faraday-electrolysis/faraday-moles.js';
import law_jouleLenz from './joule-lenz/law.js';
import formula_jouleLenz_joulePower from './joule-lenz/joule-power.js';
import law_ohm from './ohm/law.js';
import formula_ohm_cellCurrent from './ohm/cell-current.js';
import formula_ohm_ohmCurrent from './ohm/ohm-current.js';
import formula_ohm_ohmResistance from './ohm/ohm-resistance.js';
import formula_ohm_ohmVoltage from './ohm/ohm-voltage.js';
import law_parallel from './parallel/law.js';
import formula_parallel_parallelCurrent from './parallel/parallel-current.js';
import formula_parallel_parallelResistance from './parallel/parallel-resistance.js';
import law_resistance from './resistance/law.js';
import formula_resistance_cellResistance from './resistance/cell-resistance.js';
import formula_resistance_resistanceTemperature from './resistance/resistance-temperature.js';
import formula_resistance_temperatureCoefficient from './resistance/temperature-coefficient.js';
import law_series from './series/law.js';
import formula_series_seriesResistance from './series/series-resistance.js';
import formula_series_seriesVoltage from './series/series-voltage.js';

export const ELECTRICAL_LAWS: readonly LawSpec[] = [
  law_electricPower,
  law_electromagnet,
  law_electromagneticInduction,
  law_faradayElectrolysis,
  law_jouleLenz,
  law_ohm,
  law_parallel,
  law_resistance,
  law_series,
];

export const ELECTRICAL_FORMULAS: readonly FormulaSpec[] = [
  formula_electricPower_power,
  formula_electromagnet_compassField,
  formula_electromagneticInduction_inducedEmf,
  formula_faradayElectrolysis_electrochemicalEquivalent,
  formula_faradayElectrolysis_faradayEquivalent,
  formula_faradayElectrolysis_faradayMoles,
  formula_jouleLenz_joulePower,
  formula_ohm_cellCurrent,
  formula_ohm_ohmCurrent,
  formula_ohm_ohmResistance,
  formula_ohm_ohmVoltage,
  formula_parallel_parallelCurrent,
  formula_parallel_parallelResistance,
  formula_resistance_cellResistance,
  formula_resistance_resistanceTemperature,
  formula_resistance_temperatureCoefficient,
  formula_series_seriesResistance,
  formula_series_seriesVoltage,
];
